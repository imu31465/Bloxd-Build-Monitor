export const id = 258;
export const ids = [258];
export const modules = {
  39087: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      LegacyEverythingMenu: () => Aj
    });
    var Fw = Uw(76),
      Dw = Uw(97),
      uw = Uw(18),
      jw = Uw(1943),
      pw = Uw(1604),
      ow = Uw(1966),
      Lw = Uw(38667),
      Kw = Uw(6985),
      tw = Uw(1527),
      ew = Uw(868),
      Qw = Uw(1768),
      hw = Uw(6326),
      Ew = Uw(459),
      Zw = Uw(6424),
      gw = Uw(38672),
      Ww = Uw(1390),
      nw = Uw.n(Ww),
      sw = Uw(1853),
      aw = Uw(2873),
      Aw = Uw(1448),
      lw = Uw(1428);

    function dw(ww) {
      return !!ww.iconElement || !!ww.faIcon
    }

    function Hw(ww) {
      let {
        items: Pw,
        link: Uw,
        onClick: Fw,
        selectedItemId: Dw,
        className: uw,
        padStartsOnTab: pw = !0
      } = ww;
      const {
        t: ow
      } = (0, tw.F)(), Lw = (0, Aw.w)(), Kw = [];
      for (const jw of Pw) {
        var ew;
        const ww = Kw[Kw.length - 1];
        var Qw;
        if (ww && ww.title === (null !== (ew = jw.section) && void 0 !== ew ? ew : null)) ww.items.push(jw);
        else Kw.push({
          title: null !== (Qw = jw.section) && void 0 !== Qw ? Qw : null,
          items: [jw]
        })
      }
      const hw = Lw && Pw.every(dw);
      return (0, lw.jsxs)("div", {
        className: nw()("LegacyMenuSideBarBody", uw),
        "data-pad-tabs": "2",
        children: [Kw.map(((ww, Pw) => {
          var Uw;
          return (0, lw.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [ww.title && (0, lw.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: ow(ww.title)
            }), ww.items.map((ww => {
              var Pw;
              const Uw = dw(ww);
              return (0, lw.jsxs)("div", {
                "data-pad-tab": !0,
                "data-menu-tab": ww.id,
                "data-pad-selected": Dw === ww.id ? "true" : void 0,
                "data-pad-default-focus": pw && Dw === ww.id || void 0,
                className: nw()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: Dw === ww.id
                }),
                onClick: () => {
                  Fw(ww.id)
                },
                children: [Uw && (0, lw.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (Pw = ww.iconElement) && void 0 !== Pw ? Pw : (0, lw.jsx)(sw.b, {
                    name: ww.faIcon
                  })
                }), (!Lw || !Uw) && (0, lw.jsx)("div", {
                  children: ow(ww.title)
                }), ww.redDot && (0, lw.jsx)(aw.b, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, ww.id)
            }))]
          }, null !== (Uw = ww.title) && void 0 !== Uw ? Uw : Pw)
        })), Uw && (0, lw.jsxs)("div", {
          ...(0, jw.ib)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": hw ? ow(Uw.title) : void 0,
          title: hw ? ow(Uw.title) : void 0,
          onClick: Uw.onClick,
          children: [(0, lw.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, lw.jsx)(sw.b, {
              name: Uw.faIcon
            })
          }), !hw && (0, lw.jsx)("div", {
            children: ow(Uw.title)
          }), !hw && (0, lw.jsx)(sw.b, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var qw = Uw(38757),
      Mw = Uw(3239),
      mw = Uw(4667),
      fw = Uw(2590),
      Bw = Uw(1869),
      zw = Uw(12235),
      Yw = Uw(12015),
      Sw = Uw(2725),
      iw = Uw(5638),
      kw = Uw(127),
      xw = Uw(1455),
      Gw = Uw(3113),
      vw = Uw(5342),
      Cw = Uw(5336),
      yw = Uw(5443);

    function Rw() {
      const {
        t: ww
      } = (0, tw.F)(), {
        partyInformation: Pw
      } = (0, Gw.k)();
      return (0, lw.jsx)(jw.I, {
        className: "PlayWithFriendsButton SmallTextLight PlayWithFriendsButtonIconOnly",
        showPress: !0,
        ariaLabel: ww("socialBar:playWithFriends"),
        title: ww("socialBar:playWithFriends"),
        analyticsClick: (0, Cw.p)("in_game_menu", null !== Pw),
        onClick: () => {
          (0, vw.f)()
        },
        children: (0, lw.jsx)(sw.b, {
          name: "user-group"
        })
      })
    }

    function Ow() {
      const {
        gameState: ww
      } = (0, uw.p)(["gameState"]);
      return "inGame" !== ww || !kw.featureFlags.useSocialFeatures || (0, yw.b)() ? null : (0, lw.jsx)(Rw, {})
    }
    var Tw = Uw(4557),
      Jw = Uw(1972),
      Vw = Uw(5124),
      rw = Uw(38783),
      Iw = Uw(38718),
      Xw = Uw(4214),
      Nw = Uw(4584),
      bw = Uw(39015);
    var wP = Uw(5910),
      PP = Uw(39025),
      UP = Uw(4508),
      FP = Uw(5321),
      DP = Uw(1392),
      uP = Uw(1409),
      jP = Uw(1632),
      pP = Uw(7036);

    function oP(ww) {
      let {
        columnRef: Pw,
        shown: Uw = !0,
        ...Dw
      } = ww;
      const uw = (0, Fw.useRef)(null),
        {
          before: jw,
          after: pw
        } = (0, pP.g)(uw, "y");
      return (0, Fw.useLayoutEffect)((() => {
        const ww = uw.current,
          Pw = ww.querySelector(".ActiveMenuSideBarBodyTab");
        if (!Pw || 0 === ww.clientHeight) return;
        const Uw = parseFloat(getComputedStyle(ww).scrollPaddingTop) || 0,
          Fw = ww.getBoundingClientRect(),
          Dw = Pw.getBoundingClientRect();
        Dw.top < Fw.top + Uw ? ww.scrollTop -= Fw.top + Uw - Dw.top : Dw.bottom > Fw.bottom - Uw && (ww.scrollTop += Dw.bottom - (Fw.bottom - Uw))
      }), [Dw.selectedItemId, Uw]), (0, lw.jsxs)("div", {
        ref: Pw,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, lw.jsx)("div", {
          ref: uw,
          className: nw()("LegacyMenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: jw,
            MenuSidebarScrollMoreBelow: pw
          }),
          children: (0, lw.jsx)(Hw, {
            ...Dw
          })
        }), pw && (0, lw.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, lw.jsx)(sw.b, {
            name: "angle-down"
          })
        })]
      })
    }
    var LP = Uw(4044),
      KP = Uw(1206),
      tP = Uw(4325),
      eP = Uw(5033),
      QP = Uw(2629),
      hP = Uw(4227),
      EP = Uw(4230),
      ZP = Uw(2289),
      gP = Uw(1951),
      WP = Uw(9697),
      nP = Uw(38318),
      sP = Uw(4532);

    function aP(ww) {
      let {
        setApplySettingsCallback: Pw
      } = ww;
      const {
        clientEscMenuOptions: Uw
      } = (0, uw.p)(["clientEscMenuOptions"]), [Dw, pw] = (0, Fw.useState)(!1), [ow, Lw] = (0, Fw.useState)(!1), [Kw, tw] = (0, Fw.useState)(6400), [ew, Qw] = (0, Fw.useState)(3600), [hw, Ew] = (0, Fw.useState)(!1), [Zw, gw] = (0, Fw.useState)(!1);

      function Ww(ww) {
        const Pw = "screenshot" === ww ? Lw : pw;
        Pw(!0);
        const Uw = hw ? "normals" : Zw ? "depth" : null;
        nP.devTools.downloadScene(ww, {
          width: Kw,
          height: ew,
          colouring: Uw
        }).catch((ww => {
          console.error("Couldn't download the scene", ww)
        })).finally((() => {
          Pw(!1)
        }))
      }
      return (0, lw.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, lw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, lw.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, lw.jsx)(jw.g, {
            onClick: sP.i,
            children: "Open Console"
          })]
        }), (0, lw.jsx)(WP.e, {
          label: "Disable Ambient Occlusion",
          checked: Uw.disableAmbientOcclusion,
          onClick: ww => {
            uw.d.setClientEscMenuOptions({
              disableAmbientOcclusion: ww
            }), Pw((() => WP.n))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), nP.devTools.supports("ambientLight") && (0, lw.jsx)(WP.j, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: Uw.ambientLightIntensity,
          onChange: ww => {
            nP.devTools.setAmbientLightIntensity(ww).then((() => {
              uw.d.setClientEscMenuOptions({
                ambientLightIntensity: ww
              })
            })).catch((ww => {
              console.error("Couldn't set the ambient light", ww)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), nP.devTools.supports("weaponRaycasts") && (0, lw.jsx)(WP.e, {
          label: "Show Weapon Raycasts",
          checked: Uw.showWeaponRaycasts,
          onClick: ww => {
            uw.d.setClientEscMenuOptions({
              showWeaponRaycasts: ww
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, lw.jsx)(WP.e, {
          label: "Hide Nametags",
          checked: Uw.hideNametags,
          onClick: ww => {
            uw.d.setClientEscMenuOptions({
              hideNametags: ww
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), nP.devTools.supports("sceneDownload") && (0, lw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, lw.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, lw.jsx)(WP.e, {
              label: "Apply normal-based coloring",
              checked: hw,
              onClick: ww => {
                Ew(ww), ww && gw(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, lw.jsx)(WP.e, {
              label: "Apply depth-based coloring",
              checked: Zw,
              onClick: ww => {
                gw(ww), ww && Ew(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, lw.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, lw.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, lw.jsx)(ZP.e, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ww, Pw) => {
                  const Uw = parseInt(ww) || 6400;
                  tw(Uw)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: Kw.toString()
              }), (0, lw.jsx)("span", {
                children: "X"
              }), (0, lw.jsx)(ZP.e, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (ww, Pw) => {
                  const Uw = parseInt(ww) || 3600;
                  Qw(Uw)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: ew.toString()
              })]
            }), (0, lw.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, lw.jsxs)(jw.g, {
                onClick: () => {
                  Ww("screenshot")
                },
                disabled: ow,
                children: [ow && (0, lw.jsx)(gP.d, {}), "Download Screenshot"]
              }), (0, lw.jsxs)(jw.g, {
                onClick: () => {
                  Ww("glb")
                },
                disabled: Dw,
                children: [Dw && (0, lw.jsx)(gP.d, {}), "Download GLB"]
              })]
            })]
          }), (0, lw.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    Uw(38323);
    var AP = Uw(5650),
      lP = Uw(1462),
      dP = Uw(38325),
      HP = Uw(4873),
      qP = Uw(4887),
      MP = Uw(2014),
      mP = Uw(821),
      fP = Uw(2834),
      BP = Uw(2958),
      zP = Uw(38331),
      YP = Uw(1998),
      SP = Uw(472),
      iP = Uw(756),
      kP = Uw(4232),
      xP = Uw(2758),
      GP = Uw(6742),
      vP = Uw(38348),
      CP = Uw(38350),
      yP = Uw(6591),
      RP = Uw(4881),
      OP = Uw(38352),
      cP = Uw(4697),
      TP = Uw(38363),
      JP = Uw(38368),
      VP = Uw(1597),
      rP = Uw(1557),
      IP = Uw(38372),
      XP = Uw(5571),
      NP = Uw(4672),
      bP = Uw(4292);

    function wU(ww) {
      let {
        showing: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tw.F)(), {
        data: Fw,
        failed: Dw
      } = (0, NP.i)(XP.e, Pw);
      return 0 === (null === Fw || void 0 === Fw ? void 0 : Fw.length) || null === Fw && !Dw ? null : (0, lw.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, lw.jsx)("div", {
          className: "AccountSettingsLabel",
          children: Uw("paymentHistory:title")
        }), null === Fw && Dw && (0, lw.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: Uw("paymentHistory:loadFailed")
        }), null !== Fw && (0, lw.jsx)("ul", {
          className: "PaymentHistoryList",
          children: Fw.map((ww => (0, lw.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, lw.jsx)(bP.e, {
              entry: ww
            }), (0, lw.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, lw.jsx)("div", {
                children: (0, bP.h)(Uw, ww)
              }), (0, lw.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(ww.at).toLocaleDateString(), "number" === typeof ww.orderId && ` \xb7 ${Uw("paymentHistory:order",{orderId:ww.orderId})}`]
              })]
            })]
          }, (0, XP.d)(ww))))
        })]
      })
    }
    var PU = Uw(38381),
      UU = Uw(5266),
      FU = Uw(1573),
      DU = Uw(1591),
      uU = Uw(1813),
      jU = Uw(7225),
      pU = Uw(1161),
      oU = Uw(1538),
      LU = Uw(38358),
      KU = Uw(38416),
      tU = Uw(7253);

    function eU(ww) {
      let {
        showing: Pw
      } = ww;
      const {
        userContext: Uw,
        isUserContextUpdating: Dw
      } = (0, xw.b)(), {
        t: pw
      } = (0, tw.F)(), [ow, Lw] = (0, Fw.useState)(!1), [Kw, hw] = (0, Fw.useState)(null), [Ew, Zw] = (0, Fw.useState)(null), gw = (0, Fw.useRef)(Pw);
      (0, Fw.useEffect)((() => (gw.current = Pw, () => {
        gw.current = !1
      })), [Pw]);
      const Ww = Dw || ow,
        nw = ow || Dw && (null === Ew || void 0 === Ew ? void 0 : Ew.account) === Uw.whamm;
      return (0, lw.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, lw.jsxs)(jw.P, {
          onClick: async function() {
            if (!ow) {
              Lw(!0);
              try {
                const ww = await async function() {
                  const [ww, Pw] = await Promise.all([(0, LU.e)(), hU(Uw)]);
                  if (!gw.current) return FU.e.ok();
                  const Fw = (0, DU.d)(Uw.getPlayerName(), !kw.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await uU.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Fw
                        }
                      },
                      subtitle: (0, lw.jsx)(KU.h, {
                        warning: QU(Uw.hasLogin(), Pw),
                        subscriptions: ww
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: Pw ? pw("auth:deleteAccountTypedConfirm", {
                        playerName: Fw
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return FU.e.ok();
                  const Dw = await (0, lP.postJsonWithMetricsCookiesAndJsonResponse)(`${oU.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: uw.d.get("gameState")
                  }, {
                    retries: 3
                  }, Uw.getMetricsCookies());
                  if (Dw.error) return FU.e.error(Dw.error);
                  const {
                    deletion: jw
                  } = Dw;
                  await uU.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, lw.jsx)(KU.e, {
                      deletion: jw
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, ew.isDiscordClient)() && (await Qw.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return tU.c.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), Zw({
                    account: Uw.whamm
                  }), (0, jU.d)(Uw.whamm, {
                    keepStoredGuest: !0
                  }), FU.e.ok()
                }(), Pw = ww.isError() ? ww.asError().message : null;
                hw(Pw)
              } catch (ww) {
                console.error("Failed to delete account:", ww), hw(pw("auth:genericDeleteAccountError"))
              }
              Lw(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: Ww,
          children: [nw && (0, lw.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, lw.jsx)(gP.d, {})
          }), pw("auth:deleteAccount")]
        }), Kw && (0, lw.jsx)("div", {
          className: "DeleteAccountError",
          children: Kw
        })]
      })
    }

    function QU(ww, Pw) {
      return (0, ew.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : ww ? "auth:deleteAccountLossWarning" : Pw ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function hU(ww) {
      try {
        const {
          accountCreatedAt: Pw
        } = await (0, pU.n)(YP.e.getPlayerProfile(ww, {
          lowerCaseName: ww.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== Pw && Date.now() - Pw >= 7 * SP.f
      } catch (Pw) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Pw), !0
      }
    }
    Uw(38420);
    var EU = Uw(5367),
      ZU = Uw(6545),
      gU = Uw(6542);

    function WU(ww) {
      let {
        showing: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tw.F)(), {
        data: Fw,
        failed: Dw
      } = (0, NP.i)(EU.b, Pw), uw = null === Fw ? null : (0, EU.c)(Fw);
      return (0, lw.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, lw.jsx)("div", {
          className: "AccountSettingsLabel",
          children: Uw("settingsMenu:blockedAndIgnoredPlayers")
        }), null === uw && !Dw && (0, lw.jsx)(gP.d, {}), null === uw && Dw && (0, lw.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [Uw("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, lw.jsx)(jw.g, {
            className: "SmallTextLight",
            onClick: () => {
              EU.b.refresh()
            },
            children: Uw("general:tryAgain")
          })]
        }), 0 === (null === uw || void 0 === uw ? void 0 : uw.length) && (0, lw.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: Uw("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== uw && uw.length > 0 && (0, lw.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: uw.map((ww => {
            let {
              name: Pw,
              exclusion: Fw
            } = ww;
            const Dw = gU.g[Fw];
            return (0, lw.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, lw.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: Pw
              }), (0, lw.jsx)(jw.k, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, ZU.e)(Dw, Pw, {
                    chatMessage: null
                  })
                },
                children: Uw(gU.h[Dw].text)
              })]
            }, Pw)
          }))
        })]
      })
    }
    const nU = (0, Fw.memo)((function(ww) {
      var Pw;
      let {
        showing: Uw,
        inGame: Dw
      } = ww;
      const {
        t: pw,
        selectedLanguage: ow
      } = (0, tw.F)(), {
        hideSocialLocationFrom: Lw
      } = (0, uw.p)(["hideSocialLocationFrom"]), Kw = (0, Sw.usePurchasesAllowed)(), Qw = (0, UU.i)();
      (0, RP.h)();
      const hw = (0, LP.e)(),
        {
          userContext: Ew,
          isUserContextUpdating: Zw
        } = (0, xw.b)(),
        gw = (0, SP.mc)((0, tw.r)(ow.code, "general:timeLeft"), Ew.superRankInfo),
        Ww = null === (Pw = (0, TP.b)(Uw)) || void 0 === Pw ? void 0 : Pw.text,
        aw = Date.now(),
        Aw = (0, xP.k)(aw),
        dw = (0, kP.q)(aw),
        Hw = (0, xP.g)(aw),
        qw = (0, kP.l)(Aw.id),
        {
          purchasing: mw,
          error: fw,
          purchase: Bw
        } = (0, HP.e)(qP.b),
        zw = Hw && (0, lw.jsxs)(jw.n, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, cP.d)({
              productId: dw.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, lw.jsx)(kP.h, {}), pw(qw.giftKey)]
        }),
        Yw = (0, kP.k)(Ew.getPlayerRanks(), aw),
        iw = (0, kP.o)(Ew.superRankInfo, aw),
        Gw = (0, CP.d)(),
        vw = (0, yP.c)(null !== iw && void 0 !== iw ? iw : aw, "superRankEnds:settingsLine"),
        Cw = Aw.id !== iP.o.id || (0, SP.Cc)(Ew.superRankInfo),
        yw = Cw && !Yw && (0, SP.Cc)(Ew.superRankInfo) ? Ew.superRankInfo : null,
        Rw = gw ? pw("general:timeLeft", {
          time: gw
        }) : !(Cw && Kw) && Ww,
        [Ow, Tw] = (0, Fw.useState)(!1),
        Vw = (0, Fw.useRef)(null);
      (0, AP.d)(Vw, Dw);
      const rw = (0, Fw.useRef)(null),
        Iw = (0, fP.g)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        Xw = Ew !== lP.NULL_USER_CONTEXT && !Ew.isLoggedIn(),
        Nw = Xw && 0 !== (null === Iw || void 0 === Iw ? void 0 : Iw.length),
        bw = Xw && !Ew.hasLogin(),
        [wP, PP] = (0, Fw.useState)([]),
        [UP, FP] = (0, Fw.useState)(!1),
        uP = Ew.playerHasRank("youtuber"),
        jP = (0, Fw.useCallback)((() => YP.e.getPlayerProfile(Ew, {
          lowerCaseName: Ew.getPlayerName().toLowerCase()
        }).then((ww => {
          PP(ww.socialLinks)
        })).catch((ww => {
          console.error("Failed to refresh social links", ww)
        }))), [Ew]);
      (0, Fw.useEffect)((() => (!0 === Uw ? (clearInterval(rw.current), rw.current = setInterval(hw, 1e3)) : clearInterval(rw.current), () => {
        clearInterval(rw.current)
      })), [Uw, hw]), (0, Fw.useEffect)((() => {
        if (!Uw || !uP || Zw) return;
        let ww = !1;
        return FP(!0), PP([]), YP.e.getPlayerProfile(Ew, {
          lowerCaseName: Ew.getPlayerName().toLowerCase()
        }).then((Pw => {
          ww || PP(Pw.socialLinks)
        })).catch((ww => {
          console.error("Failed to load social links", ww)
        })).finally((() => {
          ww || FP(!1)
        })), () => {
          ww = !0
        }
      }), [Uw, uP, Zw, Ew]);
      const pP = (0, lw.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [pw("homePage:discordNamePopupTitle"), (0, lw.jsxs)(MP.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, mP.j)({
            name: Ew.getPlayerName()
          }),
          onClick: Dw ? void 0 : () => {
            DP.b.close()
          },
          children: [(0, lw.jsx)(sw.b, {
            name: "arrow-up-right-from-square"
          }), " ", pw(Dw ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, lw.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Dw && (0, lw.jsx)(VP.d, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: pw("settingsMenu:accountSettingsInGameWarning")
        }), Dw && (0, lw.jsx)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: pP
        }), (0, lw.jsxs)("div", {
          ref: Vw,
          className: nw()("AccountSettingsLockable", {
            AccountSettingsLocked: Dw
          }),
          "data-pad-ignore": Dw || void 0,
          children: [(0, lw.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [!Dw && pP, (0, lw.jsx)(zP.b, {})]
          }), (0, lw.jsx)(WP.e, {
            label: (() => {
              if ((0, rP.m)(Lw)) {
                const ww = (0, tw.r)(ow.code, "general:timeLeft"),
                  Pw = (0, SP.fb)(ww, Date.now(), Lw + rP.j);
                return `${pw("settingsMenu:hideSocialLocation")} (${pw("general:timeLeft",{time:Pw})})`
              }
              return pw("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const ww = !(0, rP.m)(Lw);
              (0, Jw.reportAnalyticsClick)({
                id: "social.hide_location",
                value: ww ? "on" : "off"
              }), Tw(!0), YP.e.setHideSocialLocation(Ew, ww).then((() => {
                uw.d.set({
                  hideSocialLocationFrom: ww ? Date.now() : null
                })
              })).finally((() => {
                Tw(!1)
              }))
            },
            checked: (0, rP.m)(Lw),
            disabled: Ow
          }), uP && (0, lw.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, lw.jsx)("div", {
              className: "AccountSettingsLabel",
              children: pw("settingsMenu:socialLinks")
            }), UP && (0, lw.jsx)(gP.d, {}), !UP && (0, lw.jsx)(IP.d, {
              socialLinks: wP,
              editable: !0,
              userContext: Ew,
              onLinksUpdated: jP
            })]
          }), (0, lw.jsxs)("div", {
            className: "SettingBox",
            children: [(0, lw.jsx)("div", {
              className: "AccountSettingsLabel",
              children: pw(Nw ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, lw.jsx)(BP.d, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), (0, dP.f)(Ew) && (0, lw.jsxs)(lw.Fragment, {
              children: [(0, lw.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, lw.jsx)(dP.e, {
                className: "AccountSettingsSignedInButton"
              })]
            })]
          }), null !== yw && (0, lw.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, lw.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, lw.jsx)(kP.g, {
                tierId: yw.tier
              })
            }), (0, lw.jsx)(OP.b, {
              showing: Uw
            })]
          }), !Yw && Kw && (0, lw.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, lw.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, lw.jsx)(kP.g, {
                tierId: Aw.id
              })
            }), null !== iw && (0, lw.jsx)(GP.c, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: iw,
              timeLeft: Gw ? vw : void 0
            }), (0, lw.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, lw.jsxs)(jw.n, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, Mw.t)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, lw.jsx)(kP.h, {}), pw(null !== iw ? "store:upgradeToHyperRank" : qw.getKey)]
              }), null !== iw && (0, lw.jsx)(vP.b, {
                className: "AccountSettingsHyperRankProlong"
              }), zw]
            }), (0, lw.jsx)(UU.d, {
              ...Qw
            })]
          }), Yw && (0, lw.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, lw.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, lw.jsx)(kP.g, {
                tierId: Aw.id
              }), Rw && (0, lw.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", Rw, ")"]
              })]
            }), Cw && (0, lw.jsx)(OP.b, {
              showing: Uw
            }), Kw && Hw && (0, lw.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, SP.Cc)(Ew.superRankInfo) && (0, lw.jsx)(JP.e, {
                subscribable: Aw.id === iP.e.id,
                days: dw.product.days,
                price: dw.price,
                buying: mw,
                onBuyDays: () => {
                  Bw(dw.id, "accountSettings")
                }
              }), zw]
            }), fw && (0, lw.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: pw(fw)
            }), (0, lw.jsx)(UU.d, {
              ...Qw
            })]
          }), (0, lw.jsx)(PU.e, {}), (0, lw.jsx)(wU, {
            showing: Uw
          }), kw.featureFlags.useSocialFeatures && (0, lw.jsx)(WU, {
            showing: Uw
          }), (0, lw.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, lw.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, lw.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: pw(sU(bw, Nw))
              }), (0, ew.isDiscordClient)() && (0, lw.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: pw("auth:discordActivityKickWarning")
              }), (0, lw.jsx)(eU, {
                showing: Uw
              })]
            }), (0, lw.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: pw(bw ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function sU(ww, Pw) {
      return ww ? Pw ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    Uw(38431);
    var aU = Uw(38438),
      AU = Uw(5241),
      lU = Uw(1577),
      dU = Uw(1927),
      HU = Uw(38447),
      qU = Uw(38428),
      MU = Uw(38454),
      mU = Uw(38470);
    const fU = [.8, .9, 1, 1.1, 1.25],
      BU = (0, Fw.memo)((function(ww) {
        let {
          inGame: Pw
        } = ww;
        const {
          t: Uw,
          selectedLanguage: Fw
        } = (0, tw.F)(), {
          clientEscMenuOptions: Dw,
          showDebugOverlay: jw,
          isTouchScreen: pw
        } = (0, uw.p)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), ow = (0, tP.n)("hideCoordinates"), Lw = (0, HU.e)();
        let Kw = "settingsMenu:showCoordinates",
          ew = "settingsMenu:showChunkCoordinates";

        function Qw(ww) {
          const Pw = new Intl.DisplayNames([ww], {
            type: "language"
          }).of(ww);
          return Pw.charAt(0).toUpperCase() + Pw.slice(1)
        }
        return ow && (Kw = "settingsMenu:showCoordinatesHidden", ew = "settingsMenu:showChunkCoordinatesHidden"), (0, lw.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [Pw && kw.featureFlags.canUseInviteLinks && (0, lw.jsxs)("div", {
            className: "SettingBox",
            children: [(0, lw.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: Uw("settingsMenu:inviteLink")
            }), (0, lw.jsx)(aU.d, {})]
          }), (0, lw.jsxs)("div", {
            className: "SettingBox",
            children: [(0, lw.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: Uw("settingsMenu:language")
            }), (0, lw.jsx)(AU.b, {
              options: Object.entries(tw.o).map((ww => {
                let [Pw, Uw] = ww;
                return {
                  label: (0, lw.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, lw.jsx)("img", {
                      src: Uw.flagImg,
                      alt: "flag"
                    }), (0, lw.jsxs)("span", {
                      children: [Qw(Pw), " ", (0, lw.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", Pw, ")"]
                      })]
                    })]
                  }),
                  value: Pw
                }
              })),
              value: Fw.code,
              onChange: ww => {
                lU.i.get().setCurrentLanguage(ww.value)
              }
            })]
          }), (0, lw.jsx)(WP.f, {
            label: Uw("settingsMenu:uiSize"),
            options: fU.map((ww => ({
              value: String(ww),
              label: `${Math.round(100*ww)}%`
            }))),
            value: String(Dw.uiSize),
            onChange: ww => {
              uw.d.setClientEscMenuOptions({
                uiSize: Number(ww)
              })
            },
            circleInfoText: Uw("settingsMenu:uiSizeInfo")
          }), Pw && pw && (0, mU.e)() && (0, lw.jsx)(MU.d, {}), !(0, kw.isMobileApp)() && (0, dU.j)() && kw.featureFlags.useForceRotateForceFullscreenOverlay && (0, lw.jsx)(WP.e, {
            label: Uw("settingsMenu:disableFullscreenMode"),
            checked: Dw.disableFullscreen,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                disableFullscreen: ww
              })
            }
          }), (0, lw.jsx)(WP.e, {
            label: Uw(Kw),
            checked: Dw.showCoordinates,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                showCoordinates: ww
              })
            },
            disabled: ow
          }), (0, lw.jsx)(WP.e, {
            label: Uw(ew),
            checked: Dw.showChunkCoordinates,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                showChunkCoordinates: ww
              })
            },
            disabled: ow
          }), (0, lw.jsx)(WP.e, {
            label: Uw("settingsMenu:showFps"),
            checked: Dw.showFPS,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                showFPS: ww
              })
            }
          }), (0, lw.jsx)(WP.e, {
            label: Uw("settingsMenu:disableBunnyHopping"),
            checked: Dw.disableBunnyHopping,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                disableBunnyHopping: ww
              })
            }
          }), "site" !== Lw && (0, lw.jsx)(WP.e, {
            label: Uw("settingsMenu:showChat"),
            checked: null === Lw && Dw.showChat,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                showChat: ww
              })
            },
            disabled: null !== Lw,
            note: (0, qU.e)(Lw, Uw)
          }), (0, lw.jsx)(WP.e, {
            label: Uw("settingsMenu:showDebugOverlay"),
            checked: jw,
            onClick: ww => {
              uw.d.set({
                showDebugOverlay: ww
              })
            }
          }), kw.featureFlags.useSocialFeatures && (0, lw.jsx)(WP.e, {
            label: Uw("settingsMenu:showFriendOnlineToasts"),
            checked: Dw.showFriendOnlineToasts,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                showFriendOnlineToasts: ww
              })
            }
          }), (0, lw.jsx)(WP.e, {
            label: Uw("settingsMenu:showNewItemIndicator"),
            checked: Dw.showNewItemIndicator,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                showNewItemIndicator: ww
              })
            }
          }), (0, lw.jsx)(WP.e, {
            label: Uw("settingsMenu:showTeamSymbols"),
            checked: Dw.showTeamSymbols,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                showTeamSymbols: ww
              })
            },
            circleInfoText: Uw("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      zU = (0, Fw.memo)((function() {
        const {
          t: ww
        } = (0, tw.F)(), {
          soundVolume: Pw,
          musicVolume: Uw,
          clientEscMenuOptions: Fw
        } = (0, uw.p)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, lw.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, lw.jsx)(WP.j, {
            name: ww("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Uw,
            onChange: ww => {
              uw.d.set({
                musicVolume: Math.round(100 * ww) / 100
              })
            },
            format: ww => ww.toFixed(2)
          }), (0, lw.jsx)(WP.j, {
            name: ww("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Pw,
            onChange: ww => {
              uw.d.set({
                soundVolume: Math.round(100 * ww) / 100
              })
            },
            format: ww => ww.toFixed(2)
          }), (0, lw.jsx)(WP.e, {
            label: ww("settingsMenu:showSoundDirections"),
            checked: Fw.showSoundDirections,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                showSoundDirections: ww
              })
            },
            circleInfoText: ww("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var YU = Uw(1134),
      SU = Uw(38476),
      iU = Uw(3002),
      kU = Uw(38485),
      xU = Uw(3188);
    const GU = {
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
      vU = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function CU(ww) {
      let {
        setting: Pw,
        value: Uw
      } = ww;
      const {
        t: Dw
      } = (0, tw.F)(), uw = (0, iU.b)(), [jw, pw] = (0, Fw.useState)(null), [ow, Lw] = (0, Fw.useState)(!1), [Kw, ew] = (0, Fw.useState)(null);
      return (0, Fw.useEffect)((() => {
        "remindersOn" === Pw && (0, xU.g)().then((ww => {
          uw.current && ew((() => ww))
        }), (ww => {
          console.error("Couldn't tell whether this device can take push notifications:", ww)
        }))
      }), [Pw, uw]), (0, lw.jsx)(WP.e, {
        className: nw()({
          DailyDropSettingFailed: ow
        }),
        label: Dw(vU[Pw].label),
        checked: null !== jw && void 0 !== jw ? jw : Uw,
        note: ow ? Dw("dailyDrop:settingFailed") : void 0,
        onClick: ww => {
          null === jw && (pw(ww), Lw(!1), ww && null !== Kw && Kw().catch((ww => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ww)
          })), (0, Nw.u)("daily_drop.setting", `${vU[Pw].reportAs}_${ww?"on":"off"}`), "remindersOn" === Pw && (0, kU.h)(), (0, Nw.x)("hidden" === Pw ? {
            hidden: ww
          } : {
            remindersOn: ww
          }).catch((ww => {
            console.error(`Failed to save the Lucky Skin Block's ${Pw} setting:`, ww), uw.current && Lw(!0)
          })).finally((() => {
            uw.current && pw(null)
          })))
        }
      })
    }
    const yU = (0, Fw.memo)((function() {
      const {
        t: ww
      } = (0, tw.F)(), {
        clientEscMenuOptions: Pw
      } = (0, uw.p)(["clientEscMenuOptions"]), {
        userContext: Uw
      } = (0, xw.b)(), Fw = Uw.dailyDrop;
      return (0, lw.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [kw.featureFlags.useSocialFeatures && (0, lw.jsx)(WP.f, {
          label: ww("notificationSettings:friendRequests"),
          options: YU.d.map((Pw => ({
            value: Pw,
            label: ww(GU[Pw].label)
          }))),
          value: Pw.friendRequestNotifications,
          onChange: ww => {
            uw.d.setClientEscMenuOptions({
              friendRequestNotifications: ww
            })
          },
          circleInfoText: (0, lw.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: YU.d.map((Pw => (0, lw.jsxs)("div", {
              children: [(0, lw.jsx)("b", {
                children: ww(GU[Pw].label)
              }), ": ", ww(GU[Pw].info)]
            }, Pw)))
          })
        }), null !== Fw && (0, lw.jsxs)(lw.Fragment, {
          children: [(0, lw.jsx)(CU, {
            setting: "remindersOn",
            value: Fw.remindersOn
          }), (0, lw.jsx)(CU, {
            setting: "hidden",
            value: Fw.hidden
          })]
        }), (0, lw.jsx)(SU.c, {})]
      })
    }));
    var RU = Uw(38255),
      OU = Uw(958),
      cU = Uw(1045),
      TU = Uw(1096),
      JU = Uw(5749),
      VU = Uw(5742),
      rU = Uw(797),
      IU = Uw(25),
      XU = Uw(38493),
      NU = Uw(38497),
      bU = Uw(38251),
      wF = Uw(38510),
      PF = Uw(6915),
      UF = Uw(38521),
      FF = Uw(38527),
      DF = Uw(38533),
      uF = Uw(36);

    function jF(ww) {
      var Pw, Dw, jw;
      let {
        minChunkAddDist: pw,
        getValue: ow,
        onChange: Lw,
        setApplySettingsCallback: Kw
      } = ww;
      const {
        t: ew
      } = (0, tw.F)(), {
        clientEscMenuOptions: Qw
      } = (0, uw.p)(["clientEscMenuOptions", "showDistantNametags"]), hw = (0, Fw.useRef)(Qw.antiAliasing), Zw = (0, Fw.useRef)(Qw.useWebGpu), [gw, Ww] = (0, Fw.useState)(null), [sw, aw] = (0, Fw.useState)(!1), [Aw, dw] = (0, Fw.useState)((() => (0, VU.h)(kw.featureFlags.settings.canUseShaderPacks))), [Hw] = (0, Fw.useState)((() => uw.d.isWebGpuDefaultOff())), [qw] = (0, Fw.useState)(cU.m), [Mw] = (0, Fw.useState)(TU.p), [mw] = (0, Fw.useState)((() => !0 === uF.h.getItem(Ew.Bc)));
      (0, Fw.useEffect)((() => {
        let ww = !1;
        return (0, kw.hasUsableWebGpuAdapter)().then((async Pw => {
          const Uw = !Pw && await (0, DF.d)();
          ww || (Ww(Pw || Uw), aw(Uw))
        })), (0, VU.o)(kw.featureFlags.settings.canUseShaderPacks) && (0, JU.g)().then((async Pw => {
          const Fw = null !== Pw && await async function(ww) {
            const [{
              isShaderPackActive: Pw
            }, {
              loadPageShaderPackCompiler: Fw
            }] = await Promise.all([Uw.e(194).then((() => Uw(9664))), Promise.all([Uw.e(110), Uw.e(187)]).then((() => Uw(9641)))]);
            return Pw(ww, await Fw())
          }(Pw);
          ww || dw(Fw)
        })), () => {
          ww = !0
        }
      }), []);
      const fw = (!(Aw && !mw) || !sw) && gw,
        Bw = (0, NU.e)(Qw.useWebGpu, fw, Aw, Hw, qw, Mw),
        zw = (0, tP.n)("lightingOverride"),
        Yw = !(0, rU.C)(zw);
      let Sw = "settingsMenu:enableLighting";
      Yw && (Sw = zw ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const iw = ww => {
          var Pw, Uw;
          const Fw = null !== (Pw = ww.antiAliasing) && void 0 !== Pw ? Pw : Qw.antiAliasing,
            Dw = null !== (Uw = ww.useWebGpu) && void 0 !== Uw ? Uw : Qw.useWebGpu,
            uw = Fw !== hw.current || Dw !== Zw.current;
          Kw(uw ? () => WP.n : null)
        },
        xw = (0, tP.n)("fogChunkDistanceOverride"),
        Gw = (0, tP.n)("fogBlockDistanceOverride"),
        vw = !(0, rU.C)(xw) || !(0, rU.C)(Gw),
        Cw = vw ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [yw, Rw] = (0, RU.c)(pw),
        [Ow, Tw] = (0, FF.c)(pw),
        Jw = ew("settingsMenu:chunkLoadDistanceDeviceLimit"),
        Vw = Math.min(null !== (Pw = ow("chunkHorizAddDist")) && void 0 !== Pw ? Pw : pw[0], Ow),
        [rw] = (0, Fw.useState)((() => (0, bU.i)("chunkHorizAddDist"))),
        [Iw] = (0, Fw.useState)((() => (0, bU.i)("chunkVertAddDist"))),
        Xw = !vw && (0, bU.b)(Qw, Vw);
      return (0, lw.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, lw.jsx)(WP.j, {
          name: ew("settingsMenu:horizontalChunkLoadDistance"),
          min: pw[0],
          max: yw,
          selectableMax: Ow,
          cappedNote: Jw,
          cappedNoteOnPush: !0,
          formatLabel: (0, bU.e)(Ow, rw, pw),
          step: 1,
          initValue: Vw,
          onChange: ww => {
            !0 === ow("showFog") && ww < ow("fogChunkDistance") && Lw("fogChunkDistance", ww), Lw("chunkHorizAddDist", ww, rw.toSave(ww, Ow, pw)), IU.l.Kt("updatedChunkLoadDist")
          },
          circleInfoText: ew("settingsMenu:chunkLoadDistanceInfo")
        }), (0, lw.jsx)(WP.j, {
          name: ew("settingsMenu:verticalChunkLoadDistance"),
          min: pw[1],
          max: Rw,
          selectableMax: Tw,
          cappedNote: Jw,
          cappedNoteOnPush: !0,
          formatLabel: (0, bU.e)(Tw, Iw, pw),
          step: 1,
          initValue: Math.min(null !== (Dw = ow("chunkVertAddDist")) && void 0 !== Dw ? Dw : pw[1], Tw),
          onChange: ww => {
            Lw("chunkVertAddDist", ww, Iw.toSave(ww, Tw, pw)), IU.l.Kt("updatedChunkLoadDist")
          },
          circleInfoText: ew("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, lw.jsx)(WP.e, {
          label: ew("settingsMenu:chunkFadeIn"),
          checked: Qw.chunkFadeIn,
          onClick: ww => {
            uw.d.setClientEscMenuOptions({
              chunkFadeIn: ww
            })
          },
          circleInfoText: ew("settingsMenu:chunkFadeInInfo")
        }), nP.devTools.supports("chunkBorders") && (0, lw.jsx)(WP.e, {
          label: ew("settingsMenu:showChunkBorders"),
          checked: Qw.showChunkBorders,
          onClick: ww => {
            uw.d.setClientEscMenuOptions({
              showChunkBorders: ww
            })
          },
          circleInfoText: ew("settingsMenu:showChunkBordersInfo")
        }), (0, lw.jsx)(WP.e, {
          label: ew(Sw),
          checked: Qw.enableLighting,
          onClick: ww => {
            uw.d.setClientEscMenuOptions({
              enableLighting: ww
            })
          },
          disabled: Yw
        }), (0, lw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, lw.jsx)(WP.e, {
            label: ew(Cw),
            checked: Qw.showFog,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                showFog: ww
              })
            },
            disabled: vw,
            className: nw()({
              SettingBoxWarning: Xw
            })
          }), (0, lw.jsx)(WP.j, {
            name: ew("settingsMenu:fogChunkDistance"),
            min: pw[0],
            max: OU.h.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (jw = Qw.fogChunkDistance) && void 0 !== jw ? jw : pw[0],
            onChange: ww => {
              uw.d.setClientEscMenuOptions({
                fogChunkDistance: ww
              }), IU.l.Kt("fogChunkDistanceChanged", ww)
            },
            circleInfoText: ew("settingsMenu:fogChunkDistanceInfo"),
            disabled: vw || !1 === ow("showFog"),
            className: nw()({
              SettingBoxWarning: Xw
            })
          }), Xw && (0, lw.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: ew("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, lw.jsx)(XU.c, {}), (0, lw.jsx)(WP.e, {
          label: ew("settingsMenu:disableViewBobbing"),
          checked: Qw.disableBobbing,
          onClick: ww => {
            uw.d.setClientEscMenuOptions({
              disableBobbing: ww
            })
          },
          circleInfoText: ew("settingsMenu:disableViewBobbingInfo")
        }), (0, lw.jsx)(WP.e, {
          label: ew("settingsMenu:antiAliasing"),
          checked: Qw.antiAliasing,
          onClick: ww => {
            iw({
              antiAliasing: ww
            }), (0, PF.i)("antiAliasing"), uw.d.setClientEscMenuOptions({
              antiAliasing: ww
            })
          },
          circleInfoText: ew("settingsMenu:antiAliasingInfo")
        }), (0, lw.jsx)(wF.c, {}), (0, lw.jsx)(WP.e, {
          label: ew("settingsMenu:pixelSmoothing"),
          checked: Qw.pixelSmoothing,
          onClick: ww => {
            uw.d.setClientEscMenuOptions({
              pixelSmoothing: ww
            })
          },
          circleInfoText: ew("settingsMenu:pixelSmoothingInfo")
        }), (0, lw.jsx)(WP.e, {
          label: ew("settingsMenu:distantNametags"),
          checked: (0, UF.b)(),
          onClick: ww => {
            uw.d.set({
              showDistantNametags: ww
            })
          },
          circleInfoText: ew("settingsMenu:distantNametagsInfo")
        }), (0, lw.jsx)(WP.e, {
          label: ew(Bw.translationKey),
          checked: Bw.checked,
          onClick: ww => {
            iw({
              useWebGpu: ww
            }), uw.d.setWebGpuSettingByToggle(ww)
          },
          circleInfoText: ew("settingsMenu:newWebGpuInfo"),
          disabled: Bw.disabled
        })]
      })
    }
    var pF = Uw(6907),
      oF = (Uw(12274), Uw(2597)),
      LF = Uw(2605),
      KF = Uw(833),
      tF = Uw(2608),
      eF = Uw(2612),
      QF = Uw(12280),
      hF = Uw(12288),
      EF = Uw(12294),
      ZF = Uw(12301),
      gF = Uw(12316),
      WF = Uw(12329),
      nF = Uw(12807);

    function sF() {
      var ww, Pw, Uw, Fw;
      const Dw = (0, nF.d)(),
        uw = (0, nF.b)();
      return (0, lw.jsx)(WF.h, {
        legacyRow: {
          rowIcons: Dw,
          pinnedIcons: {
            rightOfCamera: null !== (ww = null === (Pw = uw.rightOfCamera) || void 0 === Pw ? void 0 : Pw.icon) && void 0 !== ww ? ww : null,
            leftEnd: null !== (Uw = null === (Fw = uw.leftEnd) || void 0 === Fw ? void 0 : Fw.icon) && void 0 !== Uw ? Uw : null
          }
        }
      })
    }
    const aF = [function() {
      return (0, lw.jsx)(WF.e, {
        Editor: sF
      })
    }, ZF.d, EF.c, function() {
      return (0, lw.jsx)(hF.c, {})
    }, gF.d];

    function AF() {
      return (0, lw.jsx)(lw.Fragment, {
        children: aF.map(((ww, Pw) => (0, lw.jsx)(ww, {}, Pw)))
      })
    }
    var lF = Uw(12425),
      dF = Uw(6788);

    function HF() {
      const {
        t: ww
      } = (0, tw.F)(), {
        isTouchScreen: Pw,
        clientEscMenuOptions: Uw,
        gameState: Dw
      } = (0, uw.p)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), pw = (0, tP.n)("ezBridging"), ow = (0, tP.n)("ezTowering"), Lw = "inGame" !== Dw || !0 === pw, Kw = "inGame" !== Dw || !0 === ow, [, ew] = (0, Fw.useReducer)((ww => ww + 1), 0), Qw = (0, QF.g)(), [hw, Ew] = (0, Fw.useState)(dF.f);
      return (0, lw.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Qw && (0, lw.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, lw.jsx)("div", {
            children: ww("controller:settingsControlsNote")
          }), (0, lw.jsx)(jw.W, {
            onClick: () => {
              uw.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: ww("controller:settingsOpenController")
          })]
        }), (0, kw.isTouchscreen)() && !(0, kw.isMobile)() ? (0, lw.jsx)(lw.Fragment, {
          children: (0, lw.jsx)(WP.e, {
            label: ww("settingsMenu:useTouchControls"),
            checked: hw,
            onClick: ww => {
              (0, dF.d)(ww), Ew(ww)
            }
          })
        }) : null, Pw && (0, lw.jsx)(AF, {}), (Pw || Qw) && (0, lw.jsx)(lF.b, {}), Lw && (0, lw.jsx)(WP.e, {
          label: ww("settingsMenu:ezBridging"),
          checked: Uw.ezBridging,
          onClick: ww => {
            uw.d.setClientEscMenuOptions({
              ezBridging: ww
            })
          },
          circleInfoText: ww("settingsMenu:ezBridgingInfo")
        }), Kw && (0, lw.jsx)(WP.e, {
          label: ww("settingsMenu:ezTowering"),
          checked: Uw.ezTowering,
          onClick: ww => {
            uw.d.setClientEscMenuOptions({
              ezTowering: ww
            })
          },
          circleInfoText: ww("settingsMenu:ezToweringInfo")
        }), (0, lw.jsx)(WP.e, {
          label: ww("settingsMenu:crouchToggle"),
          checked: Uw.crouchIsToggle,
          onClick: ww => {
            uw.d.setClientEscMenuOptions({
              crouchIsToggle: ww
            })
          },
          circleInfoText: ww("settingsMenu:crouchToggleInfo")
        }), (0, lw.jsx)(WP.e, {
          label: ww("settingsMenu:hideUiToggle"),
          checked: Uw.hideUiIsToggle,
          onClick: ww => {
            uw.d.setClientEscMenuOptions({
              hideUiIsToggle: ww
            })
          },
          circleInfoText: ww("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, KF.d)() && (0, lw.jsx)(WP.j, {
          name: ww("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: Uw.touchscreenSensitivity,
          onChange: ww => {
            uw.d.setClientEscMenuOptions({
              touchscreenSensitivity: ww
            })
          }
        }), !(0, kw.isMobile)() && (0, lw.jsx)(WP.j, {
          name: ww("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: Uw.mouseSensitivity,
          onChange: ww => {
            uw.d.setClientEscMenuOptions({
              mouseSensitivity: ww
            })
          }
        }), !(0, kw.isMobile)() && (0, lw.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, lw.jsx)("div", {
            className: "SliderText",
            children: ww("settingsMenu:keyBindings")
          }), oF.f.map((Pw => (0, lw.jsx)(qF, {
            title: ww(Pw.name.translationKey, Pw.name.params),
            defaultOpen: oF.i.has(Pw.id),
            children: Pw.actions.map((ww => (0, lw.jsx)(MF, {
              noaAction: ww,
              forceUpdate: ew,
              clashesWith: Pw.clashesWith,
              showPadGlyph: Qw
            }, ww)))
          }, Pw.name.translationKey))), (0, lw.jsx)(jw.P, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, oF.M)(), ew()
            },
            children: ww("controls:resetBindings")
          })]
        })]
      })
    }

    function qF(ww) {
      let {
        title: Pw,
        defaultOpen: Uw,
        children: Dw
      } = ww;
      const [uw, jw] = (0, Fw.useState)(Uw);
      return (0, lw.jsxs)("div", {
        className: nw()("ControlsSection", {
          Collapsed: !uw
        }),
        children: [(0, lw.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            jw(!uw)
          },
          children: [(0, lw.jsx)("div", {
            className: "ControlsSectionTitle",
            children: Pw
          }), (0, lw.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), uw && (0, lw.jsx)("div", {
          className: "ControlsSectionRows",
          children: Dw
        })]
      })
    }

    function MF(ww) {
      let {
        noaAction: Pw,
        forceUpdate: Uw,
        clashesWith: Dw,
        showPadGlyph: uw
      } = ww;
      const {
        t: pw
      } = (0, tw.F)(), ow = (0, eF.e)(Pw), [Lw, Kw] = (0, Fw.useState)(!1), [ew, Qw] = (0, Fw.useState)("controls:clickToEnterNewBinding"), [hw, Ew] = (0, Fw.useState)(null), [Zw, gw] = (0, Fw.useState)(null), Ww = (0, Fw.useRef)(null);
      (0, Fw.useEffect)((() => {
        Lw && Ww.current && Ww.current.focus()
      }), [Lw]);
      const sw = oF.A[Pw].filter((ww => LF.j[ww]));
      let aw = null;
      const Aw = [],
        dw = Dw.flatMap((ww => {
          var Pw, Uw;
          return null !== (Pw = null === (Uw = oF.f.find((Pw => Pw.id === ww))) || void 0 === Uw ? void 0 : Uw.actions) && void 0 !== Pw ? Pw : []
        }));
      for (const Fw of dw) {
        if (Fw === Pw) continue;
        const ww = oF.A[Fw];
        for (const Pw of ww) sw.includes(Pw) && Aw.push(pw(oF.C[Fw].translationKey, oF.C[Fw].params))
      }
      Aw.length > 0 && (aw = pw("controls:sharedBindingsWarning") + " ", aw += Aw.join(", "));
      const Hw = () => {
          Kw(!1), Ew(null), Qw("controls:clickToEnterNewBinding"), gw(null)
        },
        qw = () => "BindingInput_" + Pw;
      return (0, lw.jsxs)(VP.d, {
        level: 3,
        surface: "panel",
        className: nw()("ControlRow", {
          WarningBorder: null !== aw
        }),
        children: [(0, lw.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, lw.jsxs)("div", {
            className: "ControlName",
            children: [pw(oF.C[Pw].translationKey, oF.C[Pw].params), uw && ow && (0, lw.jsx)(tF.c, {
              glyph: ow,
              className: "ControlPadGlyph"
            })]
          }), (0, lw.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, lw.jsxs)("div", {
              className: "ControlBindingsList",
              children: [sw.map((ww => (0, lw.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, lw.jsx)("div", {
                  children: (0, oF.o)(ww)
                }), (0, lw.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const Fw = (0, oF.E)(Pw, ww);
                    Fw.isError() ? gw(Fw.asError().message) : gw(null), Uw()
                  },
                  children: "\xd7"
                })]
              }, ww))), !Lw && (0, lw.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Kw(!0), gw(null)
                },
                children: (0, lw.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), Lw && (0, lw.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, lw.jsxs)("div", {
                className: "InputContainer",
                children: [(0, lw.jsx)("div", {
                  className: "InputOverlay",
                  children: hw ? (0, oF.o)(hw) : (0, lw.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: pw(ew)
                  })
                }), (0, lw.jsx)("input", {
                  ref: Ww,
                  id: qw(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: ww => {
                    if ("Escape" === ww.code) return Hw(), ww.preventDefault(), void ww.stopPropagation();
                    const Pw = ww.code;
                    LF.e.includes(Pw) ? (gw(null), Ew(Pw)) : (gw("controls:keyIsReserved"), Ew(null)), ww.preventDefault(), ww.stopPropagation()
                  },
                  onMouseDown: ww => {
                    const Pw = "Mouse" + (ww.button + 1);
                    document.activeElement && document.activeElement.id === qw() ? LF.e.includes(Pw) ? (gw(null), Ew(Pw)) : (gw("controls:keyIsReserved"), Ew(null)) : Qw("controls:enterNewBinding"), ww.stopPropagation()
                  },
                  onBlur: () => {
                    Qw("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, lw.jsx)(jw.g, {
                onPointerDown: ww => {
                  ww.preventDefault()
                },
                onClick: () => {
                  (0, oF.e)(Pw, hw), Uw(), Hw()
                },
                className: "ControlBindingAddButton",
                disabled: null === hw,
                children: pw("general:add")
              }), (0, lw.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  Hw()
                },
                children: "\xd7"
              })]
            }), Zw && (0, lw.jsx)("div", {
              className: "ControlBindingError",
              children: pw(Zw)
            })]
          })]
        }), aw && (0, lw.jsx)("div", {
          className: "ControlRowWarning",
          children: aw
        })]
      })
    }
    Uw(38535);
    var mF = Uw(38538),
      fF = Uw(38543),
      BF = Uw(38558),
      zF = Uw(38569),
      YF = Uw(38586),
      SF = Uw(38591),
      iF = Uw(38601);
    let kF = "sky";

    function xF(ww) {
      let {
        showing: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tw.F)(), {
        isTouchScreen: Dw,
        gameState: pw,
        clientEscMenuOptions: ow
      } = (0, uw.p)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), Lw = (0, iF.n)(), [Kw, ew] = (0, Fw.useState)(kF), Qw = ww => {
        kF = ww, ew(ww)
      }, [hw, Ew] = (0, Fw.useState)(!1);
      return (0, Fw.useEffect)((() => {
        Pw || Ew(!1)
      }), [Pw]), (0, lw.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, lw.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, lw.jsx)(YF.d, {
            className: "CrosshairPreviewStage",
            settings: Lw,
            touch: Dw,
            backdrop: Kw,
            label: Uw("crosshairSettings:preview"),
            children: (0, lw.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, lw.jsx)(zF.b, {
                backdrop: Kw,
                onChange: Qw
              }), (0, lw.jsxs)(jw.W, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Ew(!0)
                },
                children: [(0, lw.jsx)(sw.b, {
                  name: "expand"
                }), " ", Uw("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, lw.jsx)("div", {
          className: "SettingBox",
          children: (0, lw.jsx)(zF.e, {
            settings: Lw,
            touch: Dw,
            backdrop: Kw,
            onChange: iF.h
          })
        }), (0, lw.jsx)(SF.e, {
          settings: Lw,
          onChange: iF.h
        }), Dw && (0, lw.jsx)(hF.c, {
          note: (0, mF.h)(Dw, ow.touchActionButtons) ? Uw("crosshairSettings:touchNote") : void 0
        }), (0, lw.jsx)(fF.e, {
          settings: Lw,
          onChange: iF.h
        }), hw && (0, lw.jsx)(BF.b, {
          settings: Lw,
          touch: Dw,
          backdrop: Kw,
          onBackdrop: Qw,
          inGame: "inGame" === pw,
          onChange: iF.h,
          onClose: () => {
            Ew(!1)
          }
        })]
      })
    }
    var GF = Uw(1879),
      vF = Uw(7994),
      CF = Uw(38610),
      yF = Uw(1938),
      RF = Uw(2577);
    const OF = {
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
        icon: Uw(5118).b,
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
      me: {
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

    function cF() {
      return Promise.all([Uw.e(110), Uw.e(187), Uw.e(186), Uw.e(140), Uw.e(367)]).then((() => Uw(45711))).then((ww => ({
        default: ww.LegacyShaderPackCategory
      })), (ww => (console.error("Failed to load the shader pack settings", ww), {
        default: TF
      })))
    }

    function TF() {
      const {
        t: ww
      } = (0, tw.F)();
      return (0, lw.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: ww("shaderPack:tabLoadFailed")
      })
    }
    var JF = Uw(943);
    const VF = /party\s*voice/i;
    let rF = !1;

    function IF(ww) {
      return Object.keys(ww).some((ww => ww.startsWith("__reactFiber$")))
    }
    const XF = ".LegacyMenuSideBarBody, .MenuSideBarSection";

    function NF(ww) {
      var Pw;
      return (null !== (Pw = ww.textContent) && void 0 !== Pw ? Pw : "").replace(/\s+/g, " ").trim()
    }

    function bF(ww) {
      for (const Pw of function(ww) {
          const Pw = new Set;
          for (const Uw of ww.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) Pw.add(Uw);
          for (const Uw of [ww, ...ww.querySelectorAll(XF)])
            for (const ww of Uw.children) Pw.add(ww);
          return [...Pw]
        }(ww))
        if (!IF(Pw) || !Pw.matches(XF) && VF.test(NF(Pw))) return Pw;
      return null
    }

    function wD(ww) {
      return ww.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const PD = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function UD(ww) {
      const Pw = document.createTreeWalker(ww, NodeFilter.SHOW_TEXT, {
        acceptNode: ww => {
          var Pw, Uw;
          return PD.has(null !== (Pw = null === (Uw = ww.parentElement) || void 0 === Uw ? void 0 : Uw.tagName.toUpperCase()) && void 0 !== Pw ? Pw : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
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

    function FD(ww, Pw) {
      const Uw = wD(Pw).slice(0, 40) || "blank";
      return `${(wD(ww.toLowerCase())||"none").slice(0,Math.max(23,JF.fb-1-Uw.length))}:${Uw}`.slice(0, JF.fb)
    }
    var DD = Uw(38264),
      uD = (Uw(38624), Uw(38262)),
      jD = Uw(2191),
      pD = Uw(5074),
      oD = Uw(38631),
      LD = Uw(38634),
      KD = Uw(38643),
      tD = Uw(38652);

    function eD(ww, Pw, Uw) {
      return ww.attachmentsRefused && Pw > 0 ? "feedback:sentWithoutAttachments" : ww.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : LD.t[Uw]
    }

    function QD(ww) {
      let {
        shown: Pw,
        onSent: Uw
      } = ww;
      const {
        t: Dw
      } = (0, tw.F)(), {
        gameState: pw
      } = (0, uw.p)(["gameState"]), ow = (0, uD.i)(), [Lw] = (0, Fw.useState)(oD.j), {
        opened: Kw
      } = Lw, [ew, Qw] = (0, Fw.useState)(Kw.kind), [hw, Ew] = (0, Fw.useState)(Kw.categories), [Zw, gw] = (0, Fw.useState)(Kw.severities), [Ww, nw] = (0, Fw.useState)(Kw.text), [sw, aw] = (0, Fw.useState)(Kw.game), [Aw, dw] = (0, Fw.useState)([]), [Hw, qw] = (0, Fw.useState)(!1), [Mw, mw] = (0, Fw.useState)(null), [fw, Bw] = (0, Fw.useState)(0), zw = (0, Fw.useRef)(!0), Yw = (0, Fw.useRef)(Pw);
      Yw.current = Pw;
      const Sw = (0, Fw.useRef)(!1),
        iw = (0, Fw.useRef)(Kw);
      iw.current = {
        kind: ew,
        categories: hw,
        severities: Zw,
        text: Ww,
        game: sw
      }, (0, Fw.useEffect)((() => () => {
        zw.current = !1, Sw.current || (0, oD.n)(iw.current, Lw)
      }), [Lw]);
      const kw = "bug" === ew,
        xw = hw[ew],
        Gw = Zw[ew],
        vw = Ww.trim(),
        Cw = vw.length >= ow.minTextLength,
        yw = null !== xw && Cw && !Hw,
        Rw = "inGame" !== pw,
        Ow = (0, KD.g)(),
        Tw = (0, LD.o)(ow),
        Jw = async () => {
          if (null === xw || !yw) return;
          qw(!0), mw(null);
          const ww = sw.trim(),
            Pw = {
              kind: ew,
              category: xw,
              ...null === Gw ? {} : {
                severity: Gw
              },
              text: vw,
              files: Aw,
              ...Rw && "" !== ww ? {
                game: ww
              } : {}
            },
            Fw = iw.current;
          let Dw;
          Sw.current = !0, (0, oD.q)(Fw, Lw.owner);
          try {
            Dw = await (0, uD.s)(Pw)
          } catch (jw) {
            console.warn("The feedback form's report threw", jw), Dw = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === Dw.ok) return (0, oD.c)(Fw), jD.d.showMessage({
            translationKey: eD(Dw, Aw.length, ew)
          }), void Uw();
          if (!zw.current || !Yw.current) {
            const ww = "disabled" === Dw.reason ? "feedback:disabled" : (0, oD.g)(Fw) ? "feedback:failedKept" : "feedback:failed";
            jD.d.showMessage({
              translationKey: ww
            })
          }
          if (!zw.current) return;
          const uw = function(ww, Pw) {
            switch (ww.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return (0, LD.r)(ww.refusal, Pw);
              default:
                return "feedback:failed"
            }
          }(Dw, ow);
          Sw.current = !1, qw(!1), mw(uw)
        }, Vw = kw ? uD.e.map((ww => ({
          value: ww,
          label: Dw(LD.e[ww])
        }))) : uD.g.map((ww => ({
          value: ww,
          label: Dw(LD.j[ww])
        })));
      return (0, lw.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, lw.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: Hw,
          children: (0, lw.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, lw.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, lw.jsx)(pD.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: Dw("feedback:title"),
                options: uD.h.map((ww => ({
                  value: ww,
                  label: Dw(LD.k[ww])
                }))),
                value: ew,
                onChange: Qw
              })
            }), (0, lw.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, lw.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Dw("feedback:type")
              }), (0, lw.jsx)(AU.b, {
                options: Vw,
                value: null !== xw && void 0 !== xw ? xw : "",
                placeholder: Dw("feedback:chooseType"),
                disabled: Hw,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: ww => {
                  if (kw && "social" === ww.value) return Bw(fw + 1), void(0, tD.b)(pw);
                  Ew(kw ? {
                    ...hw,
                    bug: ww.value
                  } : {
                    ...hw,
                    feedback: ww.value
                  })
                }
              }, `${ew}-${fw}`)]
            }), (0, lw.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, lw.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Dw(LD.z[ew])
              }), (0, lw.jsx)(pD.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Dw(LD.z[ew]),
                options: uD.l.map((ww => ({
                  value: ww,
                  label: Dw(LD.w[ew][ww])
                }))),
                value: Gw,
                onChange: ww => {
                  gw({
                    ...Zw,
                    [ew]: ww
                  })
                }
              })]
            }), Rw && (0, lw.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, lw.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Dw("general:game")
              }), (0, lw.jsx)(ZP.e, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: Kw.game,
                placeholderText: Dw("feedback:gamePlaceholder"),
                ariaLabel: Dw("feedback:gamePlaceholder"),
                onValueChange: aw
              })]
            }), (0, lw.jsx)(ZP.e, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: ow.maxTextLength,
              defaultValue: Kw.text,
              placeholderText: Dw(LD.i[ew]),
              ariaLabel: Dw(LD.i[ew]),
              onValueChange: nw
            }), (0, lw.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, lw.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Cw && Dw("feedback:tooShort", Tw), Cw && null === xw && Dw("feedback:chooseTypeToSend")]
              }), (0, lw.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${Ww.length} / ${ow.maxTextLength}`
              })]
            }), Ow && (0, lw.jsx)(KD.e, {
              files: Aw,
              onChange: dw,
              limits: ow,
              disabled: Hw
            }), kw && (0, lw.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Dw("feedback:playerReportNote")
            })]
          })
        }), null !== Mw && (0, lw.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Dw(Mw, Tw)
        }), (0, lw.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, lw.jsx)(jw.g, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              Jw()
            },
            disabled: !yw,
            loading: Hw,
            children: Dw("feedback:send")
          })
        })]
      })
    }

    function hD(ww) {
      let {
        showing: Pw
      } = ww;
      const [Uw, Dw] = (0, Fw.useState)(0);
      return (0, Fw.useEffect)((() => {
        Pw && (0, DD.b)()
      }), [Pw]), (0, lw.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, lw.jsx)(QD, {
          shown: Pw,
          onSent: () => {
            Dw((ww => ww + 1))
          }
        }, Uw)
      })
    }
    var ED = Uw(38259);
    const ZD = (0, Fw.lazy)((() => Uw.e(360).then((() => Uw(44577))).then((ww => ({
        default: ww.BloxdInformation
      }))))),
      gD = (0, Fw.lazy)(cF);

    function WD(ww) {
      return ww ? "general" : "account"
    }
    const nD = new Map,
      sD = (0, Fw.memo)((function(ww) {
        let {
          show: Pw,
          setBeforeResumeCallback: Uw
        } = ww;
        (0, eP.d)();
        const {
          gameState: Dw,
          openSettingsCategory: pw
        } = (0, uw.p)(["gameState", "openSettingsCategory"]), {
          userContext: ow
        } = (0, xw.b)(), {
          t: Lw
        } = (0, tw.F)(), Kw = (0, LP.e)(), Qw = (0, ED.c)(), hw = (0, tP.n)("minChunkAddDist"), Zw = "inGame" === Dw, [gw, Ww] = (0, Fw.useState)(WD(Zw)), [nw, aw] = (0, Fw.useState)(null), [Aw, dw] = (0, Fw.useState)([]), Hw = (0, Fw.useRef)(function() {
          const ww = new Date,
            Pw = 6 * (ww.getMonth() + ww.getDate()) % Ew.E.length;
          return [...Ew.E, ...Ew.E].slice(Pw, Pw + 6)
        }()), qw = (0, Fw.useRef)(null), Mw = (0, Fw.useRef)(null), mw = (0, yF.m)(GF.h, (0, GF.e)()), fw = Object.keys(OF).filter((ww => {
          switch (ww) {
            case "replayViewer":
              return Zw;
            case "developerTools":
              return (0, KP.f)(ow);
            case "texturePack":
              return kw.featureFlags.settings.canChangeTexturePack;
            case "me":
              return kw.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return kw.featureFlags.useSocialFeatures || null !== ow.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== ew.siteUsed;
            case "controller":
              return kw.featureFlags.useControllerSupport && (mw || "controller" === gw);
            case "feedback":
              return Qw;
            default:
              return !0
          }
        }));
        (0, yF.i)("toggleFullCoordinateOverlay", (() => {
          const ww = (0, bU.d)("showCoordinates") && (0, bU.d)("showChunkCoordinates") && (0, bU.d)("showFPS");
          (0, bU.k)("showCoordinates", !ww), (0, bU.k)("showChunkCoordinates", !ww), (0, bU.k)("showFPS", !ww), Kw()
        })), (0, yF.i)("updatedChunkLoadDist", (() => {
          Kw()
        })), (0, Fw.useEffect)((() => {
          if (aw(null), null === uw.d.get("openSettingsCategory")) {
            const ww = (0, Bw.j)() ? nD.get(Zw) : void 0;
            Ww(ww && fw.includes(ww) ? ww : WD(Zw))
          }
        }), [Pw]), (0, Fw.useEffect)((() => {
          if (Pw && Mw.current) return function(ww) {
            if (rF) return () => {};
            let Pw = null,
              Uw = null;
            const Fw = () => {
                var ww;
                null !== Uw && (clearTimeout(Uw), Uw = null), null === (ww = Pw) || void 0 === ww || ww.disconnect(), Pw = null
              },
              Dw = () => {
                const Pw = bF(ww);
                null !== Pw && (rF = !0, Fw(), (0, Jw.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: FD(window.location.hostname, UD(Pw))
                }))
              };
            return Uw = setTimeout((() => {
              Uw = null, Dw(), rF || (Pw = new MutationObserver(Dw), Pw.observe(ww, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), Fw
          }(Mw.current)
        }), [Pw]), (0, Fw.useEffect)((() => {
          null !== pw && (Ww(pw), nD.set(Zw, pw), uw.d.set({
            openSettingsCategory: null
          }))
        }), [pw, Zw]), (0, Fw.useLayoutEffect)((() => {
          qw.current && (qw.current.scrollTop = 0)
        }), [gw, Pw]), (0, Fw.useEffect)((() => {
          "updateLog" === gw && (0, EP.d)().then(dw)
        }), [gw]), (0, Fw.useEffect)((() => {
          if ((0, rU.C)(hw)) return;
          const [ww, Pw] = (0, pF.e)(), [Uw, Fw] = (0, RU.c)(hw), Dw = (0, RF.d)(hw[0], ww, Uw), uw = (0, RF.d)(hw[1], Pw, Fw);
          QP.gameBridge.send("setChunkAddDistance", {
            horizontal: Dw,
            vertical: uw
          })
        }), [hw]);
        const zw = (0, Fw.useCallback)((async () => {
          nw && (await nw(), aw(null))
        }), [nw]);

        function Yw() {
          DP.b.close()
        }
        return (0, Fw.useEffect)((() => {
          Uw((() => zw))
        }), [zw, Uw]), (0, lw.jsxs)("div", {
          className: "LegacySettingsMenu Menu",
          style: Pw ? {} : {
            display: "none"
          },
          children: [(0, lw.jsx)(oP, {
            columnRef: Mw,
            shown: Pw,
            items: fw.map((ww => {
              const Pw = OF[ww].icon;
              return {
                id: ww,
                faIcon: "string" === typeof Pw ? Pw : void 0,
                iconElement: "string" === typeof Pw ? void 0 : (0, lw.jsx)(Pw, {}),
                title: Lw(OF[ww].displayName),
                redDot: !1
              }
            })),
            selectedItemId: gw,
            onClick: ww => {
              !async function(ww) {
                await zw(), Ww(ww), nD.set(Zw, ww)
              }(ww)
            }
          }), (0, lw.jsxs)("div", {
            ref: qw,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === gw && (0, lw.jsx)(nU, {
              showing: Pw,
              inGame: Zw
            }), "general" === gw && (0, lw.jsx)(BU, {
              inGame: Zw
            }), "audio" === gw && (0, lw.jsx)(zU, {}), "notifications" === gw && (0, lw.jsx)(yU, {}), "graphics" === gw && (0, lw.jsx)(jF, {
              minChunkAddDist: null !== hw && void 0 !== hw ? hw : [2, 2],
              getValue: bU.d,
              onChange: bU.k,
              setApplySettingsCallback: aw
            }), "controls" === gw && (0, lw.jsx)(HF, {}), "crosshair" === gw && (0, lw.jsx)(xF, {
              showing: Pw
            }), "controller" === gw && kw.featureFlags.useControllerSupport && (0, lw.jsx)(QF.c, {}), kw.featureFlags.settings.canChangeTexturePack && "texturePack" === gw && (0, lw.jsx)(vF.c, {}), kw.featureFlags.settings.canUseShaderPacks && "me" === gw && (0, lw.jsx)(Fw.Suspense, {
              fallback: null,
              children: (0, lw.jsx)(gD, {
                setApplySettingsCallback: aw
              })
            }), "updateLog" === gw && (0, lw.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, lw.jsx)("div", {
                className: "UpdateLogsContainer",
                children: Aw.map(((ww, Pw) => (0, lw.jsx)(hP.b, {
                  updateLog: ww,
                  index: Pw,
                  close: Yw
                }, Pw)))
              })
            }), "information" === gw && (0, lw.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, lw.jsx)(Fw.Suspense, {
                fallback: null,
                children: (0, lw.jsx)(ZD, {})
              })
            }), "alternativeDomains" === gw && (0, lw.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, lw.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: Lw("settingsMenu:unblockedDomainsDescription")
              }), (0, lw.jsx)("div", {
                className: "AlternativeDomainsList",
                children: Hw.current.map((ww => (0, lw.jsxs)(jw.g, {
                  onClick: () => {
                    window.open(`https://${ww}`)
                  },
                  children: [(0, lw.jsx)(sw.b, {
                    name: "arrow-up-right-from-square"
                  }), " ", ww]
                }, ww)))
              })]
            }), "replayViewer" === gw && (0, lw.jsx)(CF.e, {}), "developerTools" === gw && (0, lw.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, lw.jsx)(aP, {
                setApplySettingsCallback: aw
              })
            }), "feedback" === gw && (0, lw.jsx)(hD, {
              showing: Pw
            }), null !== nw && (0, lw.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, lw.jsx)(jw.g, {
                className: "SettingsMenuRightFooterButton",
                onClick: zw,
                children: Lw("general:apply")
              })
            })]
          })]
        })
      }));
    var aD = Uw(38664),
      AD = Uw(4926),
      lD = Uw(3304);
    const dD = (0, Fw.lazy)((() => (0, AD.c)((ww => ww.loadCharacterCustomisationUI()), (ww => ww.CharacterCustomisationUI))));

    function HD(ww) {
      var Pw, Uw, Dw;
      let {
        show: uw
      } = ww;
      const {
        userContext: jw
      } = (0, xw.b)(), pw = (0, Sw.usePurchasesAllowed)(), ow = (0, Fw.useRef)(null);
      var Lw, Kw;
      jw !== lP.NULL_USER_CONTEXT && (null === (Pw = ow.current) || void 0 === Pw ? void 0 : Pw.whamm) !== jw.whamm && (ow.current = {
        whamm: jw.whamm,
        mountKey: (null !== (Lw = null === (Kw = ow.current) || void 0 === Kw ? void 0 : Kw.mountKey) && void 0 !== Lw ? Lw : -1) + 1
      });
      const [tw, ew] = (0, Fw.useState)("characters"), [Qw, hw] = (0, Fw.useState)({
        tab: "characters",
        seq: 0
      }), Zw = ww => {
        hw((Pw => ({
          tab: ww,
          seq: Pw.seq + 1
        })))
      };
      (0, yF.i)("openCustomisationTab", Zw);
      const gw = null !== (0, FP.g)(),
        Ww = jw.getOwnedCosmeticPacks(),
        nw = Ew.gc.filter((ww => "pet" === ww || "aura" === ww || "hands" === ww || "walk" === ww ? gw || (0, lD.r)(ww).some((Pw => Pw !== `${ww}_none` && (0, lD.D)(ww, Pw, Ww))) : "cape" !== ww && "nameColour" !== ww || ((0, iP.c)(jw.getPlayerRanks()) || pw || "cape" === ww && (0, lD.r)(ww).some((Pw => !(0, lD.w)(ww, Pw) && (0, lD.D)(ww, Pw, Ww)))))).join(),
        sw = (0, Fw.useMemo)((() => nw.split(",")), [nw]);
      if (!uw) return null;
      const aw = sw.map((ww => ({
        id: ww,
        faIcon: Ew.M[ww],
        title: Ew.N[ww],
        redDot: !1
      })));
      return (0, lw.jsxs)("div", {
        className: "Menu LegacyCharCustomisation",
        children: [(0, lw.jsx)(oP, {
          items: aw,
          selectedItemId: tw,
          onClick: ww => {
            Zw(ww)
          }
        }), (0, lw.jsx)("div", {
          className: "MenuBody",
          children: (0, lw.jsx)(Fw.Suspense, {
            fallback: (0, lw.jsx)(aD.e, {}),
            children: (0, lw.jsx)(dD, {
              sections: sw,
              jump: Qw,
              onSectionShown: ew
            }, null !== (Uw = null === (Dw = ow.current) || void 0 === Dw ? void 0 : Dw.mountKey) && void 0 !== Uw ? Uw : 0)
          })
        })]
      })
    }
    var qD = Uw(38765),
      MD = Uw(4334);
    const mD = (0, Fw.lazy)((() => Promise.resolve().then((() => Uw(7234))).then((ww => ww.inGameUiLoaded().then((() => Uw.e(151).then((() => Uw(45719))).then((ww => ({
        default: ww.LegacyLobbyLeaderboard
      }))))))))),
      fD = (0, Fw.lazy)((() => Promise.all([Uw.e(331), Uw.e(362), Uw.e(368)]).then((() => Uw(45721))).then((ww => ({
        default: ww.LegacyLobbyManageView
      })))));

    function BD(ww) {
      let {
        show: Pw
      } = ww;
      return Pw ? (0, lw.jsx)(zD, {}) : null
    }

    function zD() {
      const ww = (0, MD.d)();
      return (0, lw.jsxs)(lw.Fragment, {
        children: [(0, lw.jsx)(qD.b, {}), (0, lw.jsxs)(Fw.Suspense, {
          fallback: (0, lw.jsx)("div", {
            className: "LobbyLeaderboardLoading",
            children: (0, lw.jsx)(gP.d, {})
          }),
          children: [ww && (0, lw.jsx)(fD, {
            leaderboard: (0, lw.jsx)(mD, {})
          }), !ww && (0, lw.jsx)(mD, {})]
        })]
      })
    }
    Uw(4701), Uw(38790);
    var YD = Uw(2067),
      SD = Uw(4236),
      iD = Uw(4733),
      kD = Uw(4746),
      xD = Uw(4670),
      GD = Uw(1947),
      vD = Uw(4864),
      CD = Uw(4742),
      yD = Uw(5076),
      RD = Uw(3331),
      OD = Uw(5227),
      cD = Uw(3329),
      TD = Uw(38797),
      JD = Uw(3248),
      VD = Uw(5209),
      rD = Uw(5238),
      ID = Uw(5198),
      XD = Uw(38806),
      ND = Uw(38889),
      bD = Uw(4883),
      wu = Uw(38892),
      Pu = Uw(38907),
      Uu = Uw(4271),
      Fu = Uw(4636),
      Du = Uw(38910),
      uu = Uw(38927);
    const ju = {
        kind: "board"
      },
      pu = {
        display: "none"
      };
    let ou = !1;
    (0, Mw.C)(kD.prefetchBillingOfferings);
    const Lu = (0, Fw.memo)((function(ww) {
      var Pw;
      let {
        show: Uw
      } = ww;
      const {
        t: Dw
      } = (0, tw.F)(), {
        userContext: jw
      } = (0, xw.b)(), pw = (0, Sw.usePurchasesAllowed)(), ow = jw !== lP.NULL_USER_CONTEXT, Lw = (0, OD.j)(jw, Uw), [Kw, ew] = (0, eP.d)(), {
        page: Qw,
        urlMode: hw,
        goTo: Ew
      } = (0, cD.d)(), Zw = function(ww) {
        return "superRank" === ww.kind ? "superRank" : "pack" === ww.kind ? ww.pack : null
      }(Qw), {
        gameState: gw
      } = (0, uw.p)(["gameState"]), Ww = null !== (0, uP.p)((0, DP.i)()), sw = "landingPage" === gw;
      (0, TD.d)(Uw && Ww && sw, "pack" === Qw.kind), (0, RP.h)(Uw), (0, Pu.b)(Uw);
      const aw = (0, Uu.p)();
      (0, Fw.useEffect)((() => {
        Ww && (0, kD.prefetchBillingOfferings)()
      }), [Ww]), (0, Fw.useEffect)((() => {
        Ww && !Uw && sw && (0, JD.y)()
      }), [Ww, Uw, sw]);
      const [Aw, dw] = (0, Fw.useState)(0), [Hw, qw] = (0, Fw.useState)(null), [mw, fw] = (0, Fw.useState)(null), [Bw, zw] = (0, Fw.useState)(null), [Yw, iw] = (0, Fw.useState)(null), [kw, Gw] = (0, Fw.useState)(0), vw = (0, Fw.useRef)(null), Cw = (0, Fw.useRef)(null), [yw, Rw] = (0, Fw.useState)(!1), Ow = (0, Fw.useRef)(null), Tw = (0, Fw.useRef)(null), Vw = (0, Fw.useRef)(null), rw = (0, Fw.useRef)(!1), Iw = (0, Mw.I)(), Xw = (0, Fw.useRef)(0);

      function Nw() {
        dw((ww => ww + 1))
      }(0, Fw.useEffect)((() => {
        if (Uw) {
          if (ou = !0, (0, Mw.r)(), Iw && Iw.seq !== Xw.current) {
            var ww;
            Xw.current = Iw.seq, "loginResume" !== Iw.source && (0, Mw.G)();
            const Pw = (0, Mw.d)(Iw);
            hw || Ew(Pw), iw(null !== (ww = Iw.highlight) && void 0 !== ww ? ww : null);
            const Uw = "newPlayerDeal" === Iw.source || "loginResume" === Iw.source && void 0 !== Iw.highlight && (0, Fu.f)(jw).includes(Iw.highlight);
            Gw((ww => Uw ? ww + 1 : 0)), fw(null), "gift" === Iw.mode && Iw.giftRecipientName ? Lw.choose(Iw.giftRecipientName, "prefilled") : Lw.clear(), "gift" !== Iw.mode || Iw.giftRecipientName || Nw()
          }
        } else Gw(0)
      }), [Uw, Iw]), (0, Mw.H)(Uw, Iw, (ww => {
        (0, Jw.reportAnalyticsClick)({
          id: "store.open",
          value: ww
        })
      }));
      const bw = (0, Fu.M)(),
        wP = null !== Yw && null === bw && null === (0, Fu.h)((0, Fu.b)(jw)) && (0, Fu.f)(jw).includes(Yw);
      (0, Fw.useEffect)((() => {
        if (!Yw) return;
        const ww = setTimeout((() => {
          iw(null)
        }), wP ? 15e3 : 4e3);
        return () => {
          clearTimeout(ww)
        }
      }), [Yw, wP]), (0, Fw.useLayoutEffect)((() => {
        if (!Uw) return Tw.current = null, void(Vw.current = null);
        var ww, Pw;
        if (Zw) return Tw.current = Zw, void(null === (ww = Cw.current) || void 0 === ww || null === (Pw = ww.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === Pw || Pw.focus());
        const Fw = vw.current;
        if (Fw && Tw.current) {
          const ww = Vw.current;
          null !== ww && (Fw.scrollTop = ww);
          const Pw = Fw.querySelector(`[data-store-item="${Tw.current}"]`);
          if (Pw) {
            const Uw = Pw.getBoundingClientRect(),
              Dw = Fw.getBoundingClientRect();
            Pw.focus({
              preventScroll: null !== ww && Uw.bottom > Dw.top && Uw.top < Dw.bottom
            })
          }
          Tw.current = null
        }
      }), [Zw, Uw]), (0, Fw.useEffect)((() => {
        fw(null)
      }), [Lw.query, Zw]), (0, Fw.useEffect)((() => {
        if (!Bw) return;
        const ww = setTimeout((() => {
          zw(null)
        }), 8e3);
        return () => {
          clearTimeout(ww)
        }
      }), [Bw]);
      const PP = jw.superRankInfo,
        UP = jw.getOwnedCosmeticPacks(),
        FP = (0, RD.l)(Lw.query),
        jP = (0, RD.d)({
          mode: FP,
          playerKnown: ow,
          superRankInfo: PP,
          soldTierId: (0, kP.q)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: UP,
          packs: YD.t,
          recipient: Lw.recipient
        }),
        pP = jw.isLoggedIn();
      (0, Fw.useEffect)((() => {
        if (!pP || !Uw) return;
        const ww = (0, Fu.f)(jw),
          Pw = (0, Mw.G)((Pw => !0 !== Pw.newPlayerDeal && !ww.includes(Pw.item))),
          Fw = Pw && (0, RD.k)(Pw, YD.t);
        Pw && Fw && ((0, Jw.reportAnalyticsClick)({
          id: "store.login_resume",
          value: Pw.item
        }), (0, Mw.t)(Fw))
      }), [pP, Uw]);
      const oP = Uw && "gift" === FP,
        LP = (0, Fw.useRef)(oP);
      LP.current = oP;
      const KP = "none" !== Lw.recipient.status,
        tP = (0, Fw.useRef)(!1);
      (0, Fw.useEffect)((() => {
        oP ? KP && !tP.current && (tP.current = !0, (0, uu.e)((() => LP.current))) : tP.current = !1
      }), [oP, KP]);
      const QP = (0, RD.n)({
        superRankDaysLeft: jP.superRankDaysLeft,
        openedThisSession: ou || Uw,
        seenNewItems: (0, Mw.p)()
      });
      (0, Fw.useEffect)((() => {
        (0, Mw.F)(QP)
      }), [QP]);
      const hP = "self" === FP,
        EP = (0, wu.f)(Uw, Uw && hP && "board" === Qw.kind);
      if (!Uw || !pw) return yw && Rw(!1), null;
      const ZP = ew > Kw && Kw <= 700,
        gP = !ZP && ew <= 420,
        WP = "gift" === FP ? (0, RD.h)(Lw.recipient) : null,
        nP = null !== Hw,
        sP = "gift" === FP ? {
          name: WP,
          cosmetics: Lw.recipientCosmetics,
          gift: !0
        } : {
          name: ow && jw.getPlayerName() || null,
          cosmetics: jw.getPlayerCosmetics(),
          gift: !1
        };

      function aP(ww, Pw) {
        (0, Jw.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${Pw?"gift":"self"}:${ww}`
        }), Pw && (Lw.recordGift(Pw.name, ww), AP(Pw))
      }

      function AP(ww) {
        (0, OD.i)({
          name: ww.name,
          cosmetics: ww.cosmetics
        }), Ew(ju), zw((Pw => {
          var Uw;
          return {
            name: ww.name,
            seq: (null !== (Uw = null === Pw || void 0 === Pw ? void 0 : Pw.seq) && void 0 !== Uw ? Uw : 0) + 1
          }
        }))
      }
      async function dP(ww) {
        var Pw, Uw;
        if (rw.current) return;
        fw(null), iw(null);
        const Fw = "gift" === FP ? {
          name: (0, RD.h)(Lw.recipient),
          cosmetics: Lw.recipientCosmetics
        } : null;
        if (Fw && !Fw.name) return void Nw();
        const Dw = "superRank" === ww ? (0, kP.q)(Date.now()).id : (0, SD.e)(ww),
          uw = (0, Mw.l)();
        rw.current = !0;
        const jw = await (0, CD.f)(Dw, null !== (Pw = null === Fw || void 0 === Fw ? void 0 : Fw.name) && void 0 !== Pw ? Pw : null, qP.e, uw);
        if (rw.current = !1, !jw) return;
        qw(ww);
        const pw = await xD.premiumCurrencyWalletStore.purchase(Dw, null !== (Uw = null === Fw || void 0 === Fw ? void 0 : Fw.name) && void 0 !== Uw ? Uw : null, jw, uw);
        if (qw(null), pw) return pw === iD.f.rankTierNotSold && (0, RP.d)(Dw), void fw(pw);
        aP(ww, Fw), Fw ? (0, yD.g)(jw) : (0, bD.b)(Dw)
      }
      const HP = nw()("Store LegacyStore", {
        StoreGift: "gift" === FP,
        StorePortrait: ZP,
        StoreCompact: gP
      });
      let MP = null;
      if ("pack" === Qw.kind) {
        const ww = Qw.pack,
          Pw = jP.packs.find((Pw => Pw.pack === ww)),
          Uw = "error" === Lw.recipient.status ? Lw.recipient.error : null,
          Fw = null !== mw && void 0 !== mw ? mw : Uw;
        MP = (0, lw.jsx)("div", {
          ref: Cw,
          className: "CosmeticShopContainer LegacyCosmeticShopContainer",
          children: (0, lw.jsx)(vD.d, {
            pack: ww,
            onBack: () => {
              Ew(ju)
            },
            onPurchased: () => {
              aP(ww, null)
            },
            giftCta: Pw && (0, lw.jsx)(ID.f, {
              state: "gift" === FP ? Pw.state : "needsRecipient",
              item: ww,
              price: (mP = ww, "superRank" === mP ? (0, kP.q)(Date.now()).price : (0, SD.h)(mP)),
              busy: nP,
              onAct: () => {
                dP(ww)
              },
              onNeedRecipient: () => {
                Ow.current ? Ow.current.focus() : (Ew(ju), Nw())
              },
              highlight: Yw === ww
            }),
            giftNote: Fw && Dw(Fw),
            recipientInput: (0, lw.jsx)(rD.c, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: Dw("socialBar:enterPlayerName"),
              giftRecipient: Lw,
              inputRef: Ow,
              text: Lw.query
            }),
            onBuyForYourself: Lw.clear,
            ownedPacks: UP,
            startAsGift: "gift" === FP,
            highlightCta: Yw === ww
          }, ww)
        })
      }
      var mP;
      "superRank" === Qw.kind && null !== jP.superRank && (MP = (0, lw.jsx)("div", {
        ref: Cw,
        className: nw()(HP, "StoreDetailView"),
        children: (0, lw.jsx)(ND.e, {
          state: jP.superRank.state,
          daysLeft: jP.superRankDaysLeft,
          wearer: sP,
          mode: FP,
          giftName: WP,
          busy: nP,
          highlight: "superRank" === Yw,
          purchaseError: mw,
          onBack: () => {
            Ew(ju)
          },
          onChooseRecipient: () => {
            Ew(ju), Nw()
          },
          onAct: () => {
            dP("superRank")
          }
        })
      }));
      const fP = null === MP;
      return fP && !yw && Rw(!0), fP || yw ? (0, lw.jsxs)(lw.Fragment, {
        children: [MP, (0, lw.jsxs)("div", {
          ref: vw,
          className: HP,
          style: fP ? void 0 : pu,
          onScroll: ww => {
            fP && (Vw.current = ww.currentTarget.scrollTop)
          },
          children: [(0, lw.jsx)("div", {
            className: "StoreTopRow",
            children: (0, lw.jsx)(VD.c, {
              selfName: ow ? jw.getPlayerName() : "",
              giftRecipient: Lw,
              suggestionsVersion: null !== (Pw = null === Bw || void 0 === Bw ? void 0 : Bw.seq) && void 0 !== Pw ? Pw : 0,
              pulseSignal: fP ? Aw : 0,
              disabled: nP || !ow,
              self: aw ? "menu" : "radio",
              onAskForName: Nw
            })
          }), Bw && (0, lw.jsxs)(VP.d, {
            level: 3,
            className: "StoreNotice StoreNoticeGiftSent",
            onClick: () => {
              zw(null)
            },
            children: [(0, lw.jsx)(GD.b, {
              showSignal: Bw.seq
            }), RD.c, " ", Dw("store:giftSent", {
              name: Bw.name
            })]
          }, Bw.seq), !Bw && mw && (0, lw.jsx)("div", {
            className: "StoreNotice StoreNoticeError",
            children: Dw(mw)
          }), hP && EP.claimFailed, (0, lw.jsx)(XD.c, {
            layout: jP,
            hidden: !fP,
            mountAtOnce: null !== Tw.current,
            bundleGift: "gift" === FP ? {
              recipientName: WP,
              lookingUp: "pending" === Lw.recipient.status,
              busy: nP,
              onNeedRecipient: Nw,
              onSent: ww => {
                (0, Jw.reportAnalyticsClick)({
                  id: "store.purchase_done",
                  value: "gift:superGems"
                }), AP({
                  name: ww,
                  cosmetics: Lw.recipientCosmetics
                })
              }
            } : null,
            superRankTotalDays: (0, RD.q)(PP),
            busy: nP,
            highlightItem: Yw,
            onOpen: function(ww) {
              (0, Jw.reportAnalyticsClick)({
                id: "store.item_open",
                value: ww
              }), Ew((0, Mw.h)(ww))
            },
            onAct: dP,
            onNeedRecipient: Nw,
            dailyDropTile: hP && EP.tile,
            rankWearer: sP,
            portrait: ZP,
            dealBanner: "self" === FP && null !== bw && (0, lw.jsx)(Du.e, {
              view: bw,
              highlight: Yw,
              scrollSignal: kw,
              onScrolledIntoView: () => {
                Gw(0)
              }
            })
          }), EP.reveal]
        })]
      }) : MP
    }));
    var Ku = Uw(38900);

    function tu(ww) {
      let {
        show: Pw
      } = ww;
      const Uw = (0, wu.f)(Pw, Pw);
      return (0, Mw.H)(Pw && Uw.shown, (0, Mw.I)(), (ww => {
        (0, Nw.u)("daily_drop.store_only_open", ww)
      })), Pw && Uw.shown ? (0, lw.jsxs)("div", {
        className: "Store LegacyStore StoreDailyDropOnly",
        children: [Uw.claimFailed, Uw.tile && (0, lw.jsxs)("div", {
          className: "StoreDailyDropOnlyTile",
          children: [Uw.tile, (0, lw.jsx)(Ku.e, {})]
        }), Uw.reveal]
      }) : null
    }
    var eu = Uw(2180),
      Qu = Uw(1825),
      hu = Uw(5350),
      Eu = Uw(5470),
      Zu = Uw(5353),
      gu = Uw(5506),
      Wu = Uw(5480),
      nu = Uw(5527),
      su = Uw(5371),
      au = Uw(5478),
      Au = Uw(5565);

    function lu() {
      const {
        t: ww
      } = (0, tw.F)(), {
        state: Pw
      } = (0, su.m)(), Uw = (0, nu.n)("loaded" === Pw.status ? Pw.recentPlayers : []), Fw = (0, nu.q)(), Dw = "loaded" === Pw.status && 0 === Uw.length;
      return (0, lw.jsxs)(Au.c, {
        className: nw()("SocialMenuBox SocialMenuRecentPlayers", {
          SocialMenuBoxEmpty: Dw
        }),
        children: [(0, lw.jsx)(Wu.e, {
          label: ww("recentPlayers:title"),
          meta: "loaded" === Pw.status ? Uw.length : void 0
        }), "loading" === Pw.status && (0, lw.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, lw.jsx)(gP.d, {})
        }), "error" === Pw.status && (0, lw.jsx)("div", {
          className: "SocialMenuEmpty",
          children: ww("recentPlayers:loadFailed")
        }), Dw && (0, lw.jsx)("div", {
          className: "SocialMenuEmpty",
          children: ww("recentPlayers:empty")
        }), Uw.length > 0 && (0, lw.jsx)("div", {
          className: "PlayerRows",
          children: (0, lw.jsx)(au.e, {
            lazyLoadedClassName: "SocialMenuRecentPlayersLazy",
            observerUpdateDeps: [Uw],
            children: Uw.map(((ww, Pw) => (0, lw.jsx)(nu.g, {
              recentPlayer: ww,
              now: Fw,
              zIndex: Uw.length - Pw,
              source: "recently_played"
            }, ww.preview.name)))
          })
        })]
      })
    }
    var du = Uw(4275),
      Hu = Uw(3064),
      qu = Uw(3167),
      Mu = Uw(2695),
      mu = Uw(5459),
      fu = Uw(5450),
      Bu = Uw(3222),
      zu = Uw(1287),
      Yu = Uw(1185);

    function Su(ww) {
      let {
        friends: Pw,
        loading: Uw,
        followsLeader: Fw,
        showHiddenLocationWarning: Dw
      } = ww;
      const {
        t: uw
      } = (0, tw.F)(), {
        userContext: jw
      } = (0, xw.b)();
      return (0, lw.jsxs)(Au.c, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [Dw && (0, lw.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, lw.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, lw.jsx)(sw.b, {
              name: "info-circle"
            })
          }), (0, lw.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: uw("socialBar:locationIsHidden")
          })]
        }), (0, lw.jsx)(Wu.e, {
          label: (0, lw.jsxs)(lw.Fragment, {
            children: [(0, lw.jsx)(sw.b, {
              name: Mu.e
            }), " ", uw("socialBar:friends")]
          }),
          meta: (0, lw.jsxs)(lw.Fragment, {
            children: [Pw.length, Pw.length >= (0, rP.d)(jw.getPlayerRanks()) && (0, lw.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: uw("socialBar:limitReached")
            })]
          })
        }), Uw && (0, lw.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, lw.jsx)(gP.d, {})
        }), !Uw && 0 === Pw.length && (0, lw.jsx)("div", {
          className: "SocialMenuEmpty",
          children: uw("socialBar:noFriends")
        }), !Uw && Pw.length > 0 && (0, lw.jsx)("div", {
          className: "PlayerRows",
          children: (0, lw.jsx)(au.e, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [Pw],
            children: Pw.map(((ww, Uw) => (0, lw.jsx)(Zu.e, {
              playerSocialPreview: ww,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: ww => {
                eu.d.removeFriendFromState(ww)
              },
              zIndex: Pw.length - Uw,
              children: (0, lw.jsx)(Zu.b, {
                friend: ww,
                followsLeader: Fw,
                analyticsSurface: "social_menu"
              })
            }, `${ww.name}_${ww.isError}`)))
          })
        })]
      })
    }

    function iu(ww) {
      let {
        show: Pw
      } = ww;
      return Pw ? (0, lw.jsx)(ku, {}) : null
    }

    function ku() {
      const {
        t: ww
      } = (0, tw.F)(), {
        followsLeader: Pw,
        partyInformation: Uw
      } = (0, Gw.k)(), {
        loading: Dw,
        friends: pw,
        requests: ow,
        invites: Lw,
        sameNetwork: Kw
      } = (0, eu.l)(), {
        hideSocialLocationFrom: ew
      } = (0, uw.p)(["hideSocialLocationFrom"]), Qw = zu.m && (0, rP.m)(ew), [hw, Ew] = (0, Fw.useState)(Bu.k);
      (0, Fw.useEffect)((() => {
        (0, Bu.d)()
      }), []);
      const Zw = ow.map((ww => ww.name)),
        {
          state: gw,
          recentRequesters: Ww
        } = (0, su.m)(),
        aw = new Map([...("loaded" === gw.status ? gw.recentPlayers : []).map((ww => [ww.preview.name, ww])), ...Ww.map((ww => [ww.name, ww]))]),
        dw = (0, Yu.h)("(min-width: 600px) and (orientation: landscape)") && (0, Aw.q)() && !(0, yw.b)(),
        Hw = (0, lw.jsxs)(lw.Fragment, {
          children: [(0, lw.jsxs)(Au.c, {
            className: "SocialMenuBox SocialMenuParty",
            children: [(0, lw.jsx)(Wu.e, {
              label: ww("socialBar:party")
            }), (0, lw.jsx)(hu.e, {}), !(0, yw.b)() && (0, lw.jsx)(Eu.c, {
              title: ww("socialBar:inviteFriendsToParty"),
              players: (0, Eu.j)(pw, Uw),
              areFriends: !0,
              surface: "party_box",
              shownBeforeMore: 3
            })]
          }), zu.m && !Dw && Kw.length > 0 && (0, lw.jsxs)(Au.c, {
            className: "SocialMenuBox SocialMenuSameNetwork",
            children: [(0, lw.jsx)(Wu.e, {
              label: (0, lw.jsxs)(lw.Fragment, {
                children: [(0, lw.jsx)(sw.b, {
                  name: "wifi"
                }), " ", ww("socialBar:sameNetwork")]
              }),
              meta: Kw.length
            }), (0, lw.jsx)(gu.c, {
              players: Kw,
              friends: pw,
              followsLeader: Pw
            })]
          })]
        }),
        qw = (0, lw.jsx)(Su, {
          friends: pw,
          loading: Dw,
          followsLeader: Pw,
          showHiddenLocationWarning: Qw
        });
      return (0, lw.jsx)("div", {
        className: "SocialMenu",
        children: (0, lw.jsxs)("div", {
          className: nw()("SocialMenuInner", {
            SocialMenuFriendsOwnColumn: dw
          }),
          children: [dw && (0, lw.jsx)("div", {
            className: "SocialMenuColumn",
            children: qw
          }), (0, lw.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [dw && Hw, (0, lw.jsxs)(Au.c, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, lw.jsx)(Wu.e, {
                label: ww("socialBar:addFriend")
              }), (0, lw.jsx)(fu.c, {
                analyticsValue: "social_menu"
              }), (0, lw.jsx)(mu.b, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), Lw.length > 0 && (0, lw.jsxs)(Au.c, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, lw.jsx)(Wu.e, {
                label: ww("socialBar:invites"),
                meta: Lw.length
              }), Lw.map((Pw => (0, lw.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, lw.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, lw.jsx)(du.e, {
                    invite: Pw
                  })
                }), (0, lw.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, lw.jsx)(du.i, {
                    invite: Pw
                  })
                }), (0, lw.jsx)(jw.n, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, Hu.e)(Pw)
                  },
                  analyticsClick: (0, Hu.i)(Pw, !0, "social_menu"),
                  children: "playRequest" === Pw.destination.kind ? ww("general:accept") : ww("general:join")
                }), (0, lw.jsx)(Qu.f, {
                  tooltipInner: (0, lw.jsx)(lw.Fragment, {
                    children: ww("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, lw.jsx)(jw.k, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === hw || void 0 === hw ? void 0 : hw.kind) && hw.inviteId === Pw.id,
                    onClick: () => {
                      eu.d.declineInvite(Pw.id)
                    },
                    analyticsClick: (0, Hu.i)(Pw, !1, "social_menu"),
                    children: (0, lw.jsx)(sw.b, {
                      name: "xmark"
                    })
                  })
                })]
              }, Pw.id)))]
            }), (0, lw.jsxs)(Au.c, {
              className: nw()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !Dw && 0 === ow.length
              }),
              children: [(0, lw.jsx)(Wu.e, {
                label: (0, lw.jsxs)(lw.Fragment, {
                  children: [(0, lw.jsx)(sw.b, {
                    name: Mu.f
                  }), " ", ww("socialBar:requests")]
                }),
                meta: (0, lw.jsxs)(lw.Fragment, {
                  children: [ow.length, ow.length === rP.q && (0, lw.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: ww("socialBar:limitReached")
                  })]
                })
              }), Dw && (0, lw.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, lw.jsx)(gP.d, {})
              }), !Dw && 0 === ow.length && (0, lw.jsx)("div", {
                className: "SocialMenuEmpty",
                children: ww("socialBar:noFriendRequests")
              }), !Dw && ow.length > 0 && (0, lw.jsx)("div", {
                className: "PlayerRows",
                children: (0, lw.jsx)(au.e, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [ow],
                  children: ow.map(((Pw, Uw) => {
                    const Fw = aw.get(Pw.name);
                    return (0, lw.jsxs)(Zu.e, {
                      playerSocialPreview: Pw,
                      zIndex: ow.length - Uw,
                      padDefaultFocus: (0, Bu.i)(hw, Pw.name, Uw),
                      status: Fw && (0, lw.jsx)(nu.d, {
                        gameNameWithVariation: Fw.gameNameWithVariation,
                        isPrivateLobby: Fw.isPrivateLobby
                      }),
                      children: [(0, lw.jsx)(Qu.f, {
                        tooltipInner: (0, lw.jsx)(lw.Fragment, {
                          children: ww("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, lw.jsx)(jw.g, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Ew((0, Bu.h)(Zw, Uw)), (0, qu.d)(Pw.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, lw.jsx)(sw.b, {
                            name: "check"
                          })
                        })
                      }), (0, lw.jsx)(Qu.f, {
                        tooltipInner: (0, lw.jsx)(lw.Fragment, {
                          children: ww("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, lw.jsx)(jw.k, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Ew((0, Bu.h)(Zw, Uw)), (0, qu.d)(Pw.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, lw.jsx)(sw.b, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${Pw.name}_${Pw.isError}`)
                  }))
                })
              })]
            }), (0, lw.jsx)(lu, {})]
          }), !dw && (0, lw.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [Hw, qw]
          })]
        })
      })
    }
    var xu = Uw(5164),
      Gu = Uw(3228),
      vu = Uw(5299),
      Cu = Uw(38934),
      yu = Uw(38945),
      Ru = Uw(1209),
      Ou = Uw(5127),
      cu = Uw(38938);

    function Tu(ww) {
      let {
        view: Pw,
        claiming: Uw,
        tabs: Fw
      } = ww;
      const {
        t: Dw
      } = (0, tw.F)(), {
        userContext: uw
      } = (0, xw.b)(), {
        config: jw,
        state: pw,
        tier: ow,
        xpIntoTier: Lw,
        xpForNextTier: Kw,
        placeholder: ew
      } = Pw, Qw = Date.now(), hw = (0, vu.u)(Pw, Qw), Ew = ow >= jw.tierCount, Zw = !ew && hw && !Ew && Kw > 0, gw = Kw > 0 && !Ew ? Math.min(100, Lw / Kw * 100) : 100, Ww = (0, vu.l)(Pw, Qw);
      return (0, lw.jsxs)("header", {
        className: nw()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== Fw
        }),
        children: [(0, lw.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, lw.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, lw.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: Dw("seasonPass:titleSeason", {
                season: (0, Vw.H)(Dw, pw.seasonId)
              })
            }), (0, lw.jsx)(Qu.b, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, lw.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, lw.jsx)("li", {
                  children: Dw("seasonPass:infoEarnXp", {
                    xp: yu.b
                  })
                }), (0, lw.jsx)("li", {
                  children: Dw("seasonPass:infoTiers", {
                    xp: jw.xpPerTier,
                    tiers: jw.tierCount
                  })
                }), (0, lw.jsx)("li", {
                  children: Dw("seasonPass:infoTracks")
                }), (0, lw.jsx)("li", {
                  children: Dw("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, lw.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, lw.jsx)(sw.b, {
              name: "hourglass"
            }), " ", hw ? Dw("seasonPass:endsIn", {
              time: (0, Ou.b)((Pw.endsAtMs - Qw) / 6e4)
            }) : (0, Vw.b)(Pw.claimEndsAtMs, Dw, Qw)]
          })]
        }), (0, lw.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, lw.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, lw.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: Dw("seasonPass:tier"),
              "aria-label": ew ? void 0 : `${Dw("seasonPass:tier")} ${ow}`,
              children: !ew && ow
            }), (0, lw.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": ew ? void 0 : Math.round(gw),
              "aria-busy": ew,
              children: [(0, lw.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${gw}%`
                }
              }), (0, lw.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!ew && Ew && Dw("seasonPass:passComplete"), Zw && Dw("seasonPass:xpProgress", {
                  xp: Lw,
                  xpForNextTier: Kw
                })]
              })]
            }), Zw && (0, lw.jsxs)(lw.Fragment, {
              children: [(0, lw.jsx)(sw.b, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, lw.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: ow + 1
              })]
            })]
          }), (0, lw.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [hw && !Ew && Ww && (0, lw.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, lw.jsx)(sw.b, {
                name: "angles-up"
              }), " ", Dw("seasonPass:xpBoostActive", {
                multiplier: Ww.multiplier,
                time: (0, Ou.b)(Math.ceil((Ww.endsAtMs - Qw) / 6e4))
              })]
            }), hw && !Ew && !Ww && (0, lw.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: Dw("seasonPass:playToEarn")
            }), uw.type === Ru.d.ANONYMOUS && (0, lw.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: Dw("seasonPass:logInToKeep")
            })]
          })]
        }), (0, lw.jsx)(cu.b, {
          count: Pw.claimable.length,
          claiming: Uw
        }), null !== Fw && (0, lw.jsx)(pD.c, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: Dw("seasonPass:title"),
          options: [{
            value: "pass",
            label: Dw("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${Dw("seasonPass:giftingTab")}`
          }],
          value: Fw.value,
          onChange: Fw.onChange,
          padTabs: "2"
        })]
      })
    }
    var Ju = Uw(5183),
      Vu = Uw(5062),
      ru = Uw(38953),
      Iu = Uw(38972),
      Xu = Uw(4297),
      Nu = Uw(38965);

    function bu(ww) {
      let {
        view: Pw
      } = ww;
      const {
        t: Uw,
        selectedLanguage: Dw
      } = (0, tw.F)(), {
        config: uw,
        state: pw
      } = Pw, ow = uw.tierCount, Lw = (0, vu.u)(Pw) ? (0, xu.h)(uw, pw.xp, ow) : null, [Kw, ew] = (0, Fw.useState)(null), Qw = (0, Fw.useRef)(!0);
      if ((0, Fw.useEffect)((() => (Qw.current = !0, () => {
          Qw.current = !1
        })), []), null === Lw && null === Kw) return null;
      return (0, lw.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, lw.jsx)(Qu.f, {
          tooltipInner: (0, lw.jsx)("div", {
            className: "CircleInfoTooltip",
            children: Uw(pw.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, lw.jsx)(jw.n, {
            loading: null !== Kw,
            onClick: () => {
              null !== Lw && null === Kw && (async ww => {
                const Pw = (0, xu.e)(uw, {
                  tier: ow,
                  track: pw.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, Nu.e)(Uw, Dw.code, Pw, ow, ww)) return;
                ew(ww);
                const Fw = await (0, Nu.g)(ow, ww);
                Qw.current && ew(null), null !== Fw && jD.d.showMessage({
                  translationKey: Fw
                })
              })(Lw)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${ow}:${Lw}`
            },
            children: (0, lw.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [Uw("seasonPass:unlockAll"), (0, lw.jsx)("span", {
                children: "\xb7"
              }), (0, lw.jsx)(Xu.e, {
                amount: null !== Lw && void 0 !== Lw ? Lw : Kw
              })]
            })
          })
        })
      })
    }
    var wj = Uw(38981),
      Pj = Uw(1955),
      Uj = Uw(7162),
      Fj = Uw(38984),
      Dj = Uw(38987);

    function uj(ww) {
      var Pw, Uw;
      let {
        view: Dw,
        claimingKeys: uw,
        hyperWaitingCount: jw,
        onClaim: pw,
        hidden: ow = !1
      } = ww;
      const {
        t: Lw
      } = (0, tw.F)(), Kw = (0, Fw.useRef)(null), ew = (0, Fw.useRef)(null);
      (0, Pj.c)(ew);
      const {
        config: Qw,
        tier: hw,
        xpIntoTier: Ew,
        xpForNextTier: Zw,
        state: gw
      } = Dw, Ww = (0, xw.b)().userContext.getOwnedCosmeticPacks(), sw = (0, vu.u)(Dw), aw = (0, Iu.j)(gw.hasHyperRank, sw), Aw = (0, Fw.useRef)(!1);
      (0, Fw.useLayoutEffect)((() => {
        Dw.placeholder || (Aw.current = !1)
      }), [Dw.placeholder]);
      const dw = null !== (Pw = null === (Uw = Dw.claimable[0]) || void 0 === Uw ? void 0 : Uw.tier) && void 0 !== Pw ? Pw : Math.min(hw + 1, Qw.tierCount),
        {
          drawn: Hw,
          allDrawn: qw,
          show: Mw,
          showAll: mw
        } = (0, Uj.h)(Qw.tierCount, jj, ow),
        fw = (0, Fw.useRef)(null);
      (0, Fw.useLayoutEffect)((() => {
        const ww = Kw.current;
        if (!Aw.current) {
          const Pw = ww.querySelector(`[data-tier="${dw}"]`).getBoundingClientRect(),
            Uw = ww.getBoundingClientRect();
          ww.scrollLeft += Pw.left - Uw.left - .3 * ww.clientWidth, ww.scrollTop += Pw.top - Uw.top - .3 * ww.clientHeight, fw.current = {
            left: ww.scrollLeft,
            top: ww.scrollTop
          }
        }
        qw || Mw((0, Uj.b)(ww, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [dw, Dw.placeholder]), (0, Fw.useLayoutEffect)((() => {
        if (qw) return;
        const ww = Kw.current;
        return (0, Uj.d)(ww, (() => {
          Mw((0, Uj.b)(ww, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [qw, Mw]), (0, Fw.useEffect)((() => {
        const ww = Kw.current;

        function Pw(Pw) {
          Aw.current = !0, Math.abs(Pw.deltaY) <= Math.abs(Pw.deltaX) || ww.scrollWidth <= ww.clientWidth || (Pw.preventDefault(), ww.scrollLeft += Pw.deltaY)
        }
        return ww.addEventListener("wheel", Pw, {
          passive: !1
        }), () => {
          ww.removeEventListener("wheel", Pw)
        }
      }), []);
      const Bw = Zw > 0 ? Ew / Zw : 1;
      return (0, lw.jsxs)("div", {
        className: nw()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !gw.hasHyperRank
        }),
        style: ow ? Fj.c : void 0,
        children: [(0, lw.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, lw.jsxs)("div", {
            className: nw()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !gw.hasHyperRank || aw
            }),
            ref: ew,
            children: [(0, lw.jsx)(Vu.c, {
              track: "hyper",
              name: Lw("seasonPass:hyperTrack"),
              locked: !gw.hasHyperRank
            }), (0, lw.jsx)(Iu.d, {
              waitingCount: jw,
              hasHyperRank: gw.hasHyperRank,
              accruing: sw
            })]
          }), (0, lw.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, lw.jsx)(Vu.c, {
              track: "free",
              name: Lw("seasonPass:freeTrack")
            })
          })]
        }), (0, lw.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: Kw,
          onPointerDown: () => {
            Aw.current = !0
          },
          onScroll: ww => {
            const Pw = fw.current,
              {
                scrollLeft: Uw,
                scrollTop: Fw
              } = ww.currentTarget;
            qw || (null === Pw || void 0 === Pw ? void 0 : Pw.left) === Uw && Pw.top === Fw || mw()
          },
          children: (0, lw.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [Qw.tiers.map((ww => {
              const Pw = ww.tier,
                Uw = function(ww, Pw, Uw) {
                  if (ww <= Pw) return "reached";
                  return Uw && ww === Pw + 1 ? "earning" : "locked"
                }(Pw, hw, sw),
                Fw = "earning" === Uw,
                jw = Pw === Qw.tierCount,
                ow = (0, Dj.b)(Pw, hw, Qw.tierCount, sw, Bw);
              return (0, lw.jsx)(pj, {
                tierRewards: ww,
                final: jw,
                drawTiles: jw || Pw >= Hw.from && Pw <= Hw.to,
                nodeState: Uw,
                roadFillLeft: ow.left,
                roadFillRight: ow.right,
                progress: Fw ? Bw : 0,
                freeState: Dw.tileState({
                  tier: Pw,
                  track: "free"
                }),
                hyperState: Dw.tileState({
                  tier: Pw,
                  track: "hyper"
                }),
                freeClaiming: uw.has((0, vu.z)({
                  tier: Pw,
                  track: "free"
                })),
                hyperClaiming: uw.has((0, vu.z)({
                  tier: Pw,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Vw.h)(Qw, {
                  tier: Pw,
                  track: "free"
                }, Ww),
                hyperOwnedSuperGems: (0, Vw.h)(Qw, {
                  tier: Pw,
                  track: "hyper"
                }, Ww),
                hasHyperRank: gw.hasHyperRank,
                onClaim: pw
              }, Pw)
            })), !Dw.placeholder && (0, lw.jsx)(bu, {
              view: Dw
            })]
          })
        })]
      })
    }
    const jj = 2;
    const pj = (0, Fw.memo)((function(ww) {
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
      return (0, lw.jsxs)("div", {
        className: nw()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: Uw
        }),
        "data-tier": Zw,
        children: [(0, lw.jsx)(Kj, {
          tier: Zw,
          track: "hyper",
          reward: Fw ? Pw.hyper : null,
          tileState: Lw,
          claiming: tw,
          ownedSuperGems: Qw,
          hyperMark: Lj(hw, Lw),
          final: Uw,
          onClaim: Ew
        }), (0, lw.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, lw.jsx)(oj, {
            side: "left",
            fill: uw
          }), (0, lw.jsx)(oj, {
            side: "right",
            fill: jw
          }), (0, lw.jsx)(wj.e, {
            tier: Zw,
            state: Dw,
            progress: pw
          })]
        }), (0, lw.jsx)(Kj, {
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

    function oj(ww) {
      let {
        side: Pw,
        fill: Uw
      } = ww;
      return (0, lw.jsx)("span", {
        className: nw()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === Pw,
          SeasonPassTrackRoadRight: "right" === Pw,
          SeasonPassTrackRoadFilled: Uw >= 1
        }),
        children: Uw > 0 && Uw < 1 && (0, lw.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": Uw
          }
        })
      })
    }

    function Lj(ww, Pw) {
      return ww ? null : "claimed" === Pw ? "bolt" : "padlock"
    }

    function Kj(ww) {
      let {
        tier: Pw,
        track: Uw,
        reward: Fw,
        tileState: Dw,
        claiming: uw,
        ownedSuperGems: jw,
        hyperMark: pw,
        final: ow,
        onClaim: Lw
      } = ww;
      const {
        t: Kw
      } = (0, tw.F)();
      return Fw ? (0, lw.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Uw}`,
        children: (0, lw.jsx)(Ju.h, {
          reward: Fw,
          tileState: Dw,
          track: Uw,
          size: "large",
          onClaim: () => {
            Lw({
              tier: Pw,
              track: Uw
            })
          },
          claiming: uw,
          hyperMark: pw,
          ownedSuperGems: jw,
          onPreview: () => {
            (0, ru.h)(Fw, {
              tier: Pw,
              track: Uw
            })
          },
          children: ow && (0, lw.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: Kw("seasonPass:finalReward")
          })
        })
      }) : (0, lw.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Uw}`
      })
    }
    var tj = Uw(5315),
      ej = Uw(38991),
      Qj = Uw(39009);

    function hj(ww) {
      let {
        show: Pw
      } = ww;
      const {
        keys: Uw,
        shownKey: Fw
      } = (0, Fj.e)(Pw);
      return (0, lw.jsx)(lw.Fragment, {
        children: Uw.map((ww => (0, lw.jsx)(Ej, {
          show: ww === Fw
        }, ww)))
      })
    }

    function Ej(ww) {
      let {
        show: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tw.F)(), Dw = (0, FP.f)();
      (0, Fw.useEffect)((() => Pw ? ru.e : void 0), [Pw]);
      const [uw, jw] = (0, Gu.e)((ww => {
        (0, Jw.reportAnalyticsClick)({
          id: "season_pass.open",
          value: ww
        })
      })), {
        userContext: pw
      } = (0, xw.b)(), ow = "loaded" === Dw.status ? Dw.view : "noSeason" === Dw.status ? null : (0, Cu.c)(pw.getPlayerRanks().includes("hyper"));
      return (0, lw.jsxs)("div", {
        className: "SeasonPassScreen",
        style: Pw ? void 0 : Fj.c,
        children: [null === ow && "loading" === Dw.status && (0, lw.jsx)(gP.d, {}), null === ow && "error" === Dw.status && (0, lw.jsx)(Zj, {}), "noSeason" === Dw.status && (0, lw.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, lw.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Vw.d)(Uw)
          })
        }), null !== ow && (0, lw.jsx)(Wj, {
          show: Pw,
          view: ow,
          claimingKeys: "loaded" === Dw.status ? Dw.claimingKeys : gj,
          loadFailed: "error" === Dw.status,
          tab: uw,
          onTabChange: jw
        })]
      })
    }

    function Zj() {
      const {
        t: ww
      } = (0, tw.F)();
      return (0, lw.jsx)(Qj.e, {
        message: ww("seasonPass:errorLoad"),
        onRetry: () => {
          FP.d.retry()
        }
      })
    }
    const gj = new Set;

    function Wj(ww) {
      let {
        show: Pw,
        view: Uw,
        claimingKeys: Dw,
        loadFailed: uw,
        tab: jw,
        onTabChange: pw
      } = ww;
      const ow = Uw.config.gifting,
        Lw = null !== ow && "gifting" === jw,
        Kw = Uw.config.tiers.filter((ww => "needsHyper" === Uw.tileState({
          tier: ww.tier,
          track: "hyper"
        }))).length,
        tw = Dw.size > 0,
        ew = (0, tj.y)(),
        Qw = (0, Fw.useRef)({
          view: Uw,
          itemsEnabled: ew
        });
      Qw.current = {
        view: Uw,
        itemsEnabled: ew
      };
      const hw = (0, Fw.useCallback)((ww => {
          const {
            view: Pw,
            itemsEnabled: Uw
          } = Qw.current, Fw = (0, xu.e)(Pw.config, ww);
          null !== Fw && (0, vu.v)(Fw, Pw, Uw) ? (0, ru.h)(Fw, ww) : function(ww) {
            FP.d.claim(ww).catch((ww => {
              console.error("Failed to claim season pass reward", ww)
            }))
          }(ww)
        }), []),
        {
          keys: Ew,
          shownKey: Zw
        } = (0, Fj.e)(!Lw && !uw);
      return (0, lw.jsxs)("div", {
        className: nw()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: Lw,
          SeasonPassScreenPlaceholder: Uw.placeholder
        }),
        children: [(0, lw.jsx)(Tu, {
          view: Uw,
          claiming: tw,
          tabs: null !== ow ? {
            value: jw,
            onChange: pw
          } : null
        }), Lw && (0, lw.jsx)(ej.c, {
          seasonId: Uw.state.seasonId,
          config: ow,
          accruing: (0, vu.u)(Uw)
        }, Uw.state.seasonId), !Lw && uw && (0, lw.jsx)(Zj, {}), Ew.map((ww => {
          const uw = !Pw || ww !== Zw;
          return (0, lw.jsxs)(Fw.Fragment, {
            children: [(0, lw.jsx)(uj, {
              view: Uw,
              claimingKeys: Dw,
              hyperWaitingCount: Kw,
              onClaim: hw,
              hidden: uw
            }), (0, lw.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: uw ? Fj.c : void 0,
              children: [(0, lw.jsx)(cu.b, {
                count: Uw.claimable.length,
                claiming: tw
              }), (0, lw.jsx)(Iu.d, {
                waitingCount: Kw,
                hasHyperRank: Uw.state.hasHyperRank,
                accruing: (0, vu.u)(Uw)
              })]
            })]
          }, ww)
        }))]
      })
    }
    const nj = () => Promise.all([Uw.e(271), Uw.e(315), Uw.e(269), Uw.e(321), Uw.e(358), Uw.e(366), Uw.e(359)]).then((() => Uw(45697))),
      sj = (0, UP.b)() ? {
        Label: (0, Fw.lazy)((() => nj().then((ww => ({
          default: ww.LegacyAchievementsTabLabel
        }))))),
        Shown: (0, Fw.lazy)((() => nj().then((ww => ({
          default: ww.LegacyAchievementsTabShown
        }))))),
        Body: (0, Fw.lazy)(nj)
      } : null,
      aj = ww => {
        let {
          action: Pw,
          padAction: Uw
        } = ww;
        const {
          isTouchScreen: Fw
        } = (0, uw.p)(["isTouchScreen"]), Dw = (0, Bw.u)();
        return Fw && !Dw ? null : (0, lw.jsx)(fw.e, {
          className: "EverythingMenuTabKey",
          noaAction: Pw,
          padHidesKey: !0,
          padMenuShortcut: Uw
        })
      },
      Aj = (0, Fw.memo)((function() {
        const {
          t: ww
        } = (0, tw.F)(), {
          gameState: Pw,
          crosshairGameView: Uw,
          everythingMenuOverLoadingScreen: Ww
        } = (0, uw.p)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen"]), sw = (0, uP.p)((0, DP.i)()), {
          userContext: aw
        } = (0, xw.b)(), Aw = (0, FP.g)(), dw = (0, Sw.usePurchasesAllowed)(), fw = (0, Mw.L)(), {
          view: Bw
        } = (0, Nw.y)(), Gw = "dot" === fw || null === fw && "ready" === (null === Bw || void 0 === Bw ? void 0 : Bw.kind), vw = (ww, Pw) => (0, lw.jsx)(aj, {
          action: ww,
          padAction: Pw
        }), [Cw, yw] = (0, Fw.useState)(null), [Rw, UP] = (0, Fw.useState)(null), pP = (0, Fw.useRef)(null), [oP, LP] = (0, Fw.useState)(null);
        var KP;
        KP = oP, (0, Fw.useLayoutEffect)((() => {
          const ww = null === KP || void 0 === KP ? void 0 : KP.parentElement,
            Pw = null === ww || void 0 === ww ? void 0 : ww.querySelector(":scope > .EverythingMenuTabListButtonContainerStart");
          if (!KP || !ww || !Pw) return;
          const Uw = [Pw, KP],
            Fw = () => {
              for (const Pw of Uw) Pw.style.removeProperty("zoom");
              const ww = KP.scrollWidth - KP.clientWidth;
              if (ww > 1) {
                const Fw = Pw.offsetWidth + KP.clientWidth;
                for (const Pw of Uw) Pw.style.setProperty("zoom", String(Fw / (Fw + ww)))
              }
            };
          Fw();
          const Dw = new ResizeObserver(Fw);
          for (const jw of [ww, ...ww.children]) jw !== KP && Dw.observe(jw);
          const uw = new MutationObserver(Fw);
          return uw.observe(KP, {
            childList: !0,
            subtree: !0,
            characterData: !0,
            attributeFilter: ["class"]
          }), () => {
            Dw.disconnect(), uw.disconnect();
            for (const ww of Uw) ww.style.removeProperty("zoom")
          }
        }), [KP]), (0, Fw.useEffect)((() => {
          var ww;
          null === oP || void 0 === oP || null === (ww = oP.querySelector(".EverythingMenuTabActive")) || void 0 === ww || ww.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [sw, oP]);
        const tP = {
            ..."inGame" === Pw ? {} : (0, jw.ib)({
              focusOnClick: !1
            }),
            ...pw.h
          },
          eP = ww => {
            const Pw = (0, ow.f)((Pw => {
              (0, jw.bb)(Pw.currentTarget), DP.b.openPage(ww)
            }), "pointerup");
            return {
              ...tP,
              onPointerDown: ww => {
                tP.onPointerDown(ww), Pw.onPointerDown(ww)
              },
              onPointerUp: ww => {
                tP.onPointerUp(ww), Pw.onPointerUp(ww)
              },
              onClick: Pw.onClick
            }
          },
          QP = sj && (0, lw.jsx)("div", {
            ...eP(Ew.A),
            "data-pad-tab": !0,
            "data-pad-selected": sw === Ew.A ? "true" : void 0,
            className: nw()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: sw === Ew.A
            }),
            children: (0, lw.jsx)(Fw.Suspense, {
              fallback: null,
              children: (0, lw.jsx)(sj.Label, {})
            })
          }),
          hP = null !== sw;
        (0, Fw.useEffect)((() => {
          sw === Ew.p.CUSTOMISATION ? (0, Jw.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, Xw.h)()
          }) : null === sw && uw.d.get("everythingMenuOverLoadingScreen") && uw.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [sw]);
        const EP = sw !== Ew.p.COSMETIC_SHOP && !Uw,
          ZP = sw === Ew.p.SHOP;
        async function gP() {
          await async function() {
            if (!Cw) return;
            await Cw(), yw(null)
          }(), DP.b.close()
        }
        const WP = (0, Fw.useRef)(null),
          nP = (0, Fw.useCallback)((() => null !== WP.current && (0, Yw.d)(WP.current)), []);

        function sP() {
          DP.b.back()
        }(0, Fw.useEffect)((() => DP.b.registerStepBack((() => !!nP() || !!Cw && (gP(), !0)))), [nP, Cw]);
        const aP = (0, Fw.useMemo)((() => "inGame" === Pw ? {
            text: ww("settingsMenu:exitGame"),
            onClick: () => {
              (0, zw.b)()
            }
          } : (0, ew.isDiscordClient)() ? {
            text: ww("settingsMenu:exitGame"),
            onClick: () => {
              (0, Qw.n)()
            }
          } : null), [Pw, ww]),
          AP = hP && !Uw,
          lP = "inGame" !== Pw,
          dP = AP && lP,
          HP = lP || sw === Ew.A;
        (0, Fw.useLayoutEffect)((() => {
          if (dP) return uw.d.set({
            menuCoversPage: !0
          }), () => {
            uw.d.set({
              menuCoversPage: !1
            })
          }
        }), [dP]);
        const qP = (0, Fw.useRef)(null),
          MP = AP && !(0, uP.d)(sw) && "inGame" === Pw;
        (0, bw.f)(qP, MP, ".EverythingMenuBackButton", "leave"), (0, bw.f)(qP, MP, ".EverythingMenuBody", "menu");
        const mP = (0, lw.jsx)("div", {
          className: nw()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== Rw
          }),
          onClick: sP,
          children: (0, lw.jsx)(jw.l, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, lw.jsx)(Lw.d, {
          showing: hP,
          globallyUniqueKey: jP.d,
          alwaysMountChildren: !0,
          keepsMovement: ZP,
          doGameplayStartStopOnShow: "inGame" === Pw,
          children: (0, lw.jsx)(hw.c, {
            className: nw()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: Ww
            }),
            show: AP,
            children: (0, lw.jsx)(Kw.e, {
              close: sP,
              togglePointerLock: !1,
              closeClassnameList: null !== Rw ? qw.d : void 0,
              closeOnPressBackground: qw.h,
              children: (0, lw.jsxs)("div", {
                className: "EverythingMenu",
                ref: qP,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": HP ? "1" : "0.85"
                },
                children: [!(0, uP.d)(sw) && (0, lw.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, lw.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [aP && (0, lw.jsx)(jw.e, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: aP.onClick,
                      children: aP.text
                    }), (0, lw.jsx)(Ow, {}), hP && dw && (0, lw.jsx)("div", {
                      ...tP,
                      className: "EverythingMenuWallet",
                      title: ww("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, Mw.t)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, lw.jsx)(mw.g, {})
                    })]
                  }), (0, lw.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: LP,
                    "data-pad-tabs": "1",
                    children: [(0, lw.jsxs)("div", {
                      ...eP(Ew.p.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": sw === Ew.p.SETTINGS ? "true" : void 0,
                      className: nw()("EverythingMenuTab EverythingMenuTabSettings", {
                        EverythingMenuTabActive: sw === Ew.p.SETTINGS
                      }),
                      children: [ww("general:settings"), vw("OpenSettings", "pause")]
                    }), (0, lw.jsxs)("div", {
                      ...eP(Ew.p.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": sw === Ew.p.CUSTOMISATION ? "true" : void 0,
                      className: nw()("EverythingMenuTab", {
                        EverythingMenuTabActive: sw === Ew.p.CUSTOMISATION
                      }),
                      children: [ww("general:player"), vw("OpenCharacterCustomization")]
                    }), kw.featureFlags.useSocialFeatures && (0, lw.jsxs)("div", {
                      ...eP(Ew.p.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": sw === Ew.p.SOCIAL ? "true" : void 0,
                      className: nw()("EverythingMenuTab", {
                        EverythingMenuTabActive: sw === Ew.p.SOCIAL
                      }),
                      ...(0, Jw.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, sw === Ew.p.SOCIAL),
                      children: [ww("socialBar:social"), (0, lw.jsx)(Tw.e, {})]
                    }), Aw && (0, lw.jsx)("div", {
                      ...eP(Ew.p.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": sw === Ew.p.SEASON_PASS ? "true" : void 0,
                      className: nw()("EverythingMenuTab", {
                        EverythingMenuTabActive: sw === Ew.p.SEASON_PASS
                      }),
                      children: (0, Vw.H)(ww, Aw.seasonId)
                    }), QP && sj && (0, lw.jsx)(Fw.Suspense, {
                      fallback: QP,
                      children: (0, lw.jsx)(sj.Shown, {
                        children: QP
                      })
                    }), (0, Nw.q)(Bw) && (0, lw.jsxs)("div", {
                      ...eP(Ew.p.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": sw === Ew.p.COSMETIC_SHOP ? "true" : void 0,
                      className: nw()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: sw === Ew.p.COSMETIC_SHOP
                      }),
                      children: [(0, lw.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: ww("store:title")
                      }), "new" === fw && (0, lw.jsx)(rw.b, {}), Gw && (0, lw.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === Pw && (0, lw.jsxs)("div", {
                      ...eP(Ew.p.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": sw === Ew.p.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: nw()("EverythingMenuTab", {
                        EverythingMenuTabActive: sw === Ew.p.LOBBY_LEADERBOARD
                      }),
                      children: [ww("general:lobby"), vw("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, lw.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: mP
                  })]
                }), (0, uP.d)(sw) && null === Rw && mP, (0, uP.d)(sw) && null !== Rw && (0, Dw.createPortal)(mP, Rw), (0, lw.jsxs)("div", {
                  ref: WP,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, lw.jsx)(sD, {
                    show: sw === Ew.p.SETTINGS,
                    setBeforeResumeCallback: yw
                  }), (0, lw.jsx)(HD, {
                    show: sw === Ew.p.CUSTOMISATION
                  }), (0, lw.jsx)(Iw.b.Provider, {
                    value: UP,
                    children: (0, lw.jsx)(Fw.Suspense, {
                      fallback: null,
                      children: (0, lw.jsx)(gw.e, {
                        show: sw === Ew.p.SHOP,
                        LegacySidebar: Hw
                      })
                    })
                  }), (0, lw.jsx)(BD, {
                    show: sw === Ew.p.LOBBY_LEADERBOARD
                  }), dw && (0, lw.jsx)(Lu, {
                    show: sw === Ew.p.COSMETIC_SHOP
                  }), !dw && (0, lw.jsx)(tu, {
                    show: sw === Ew.p.COSMETIC_SHOP
                  }), (0, lw.jsx)(iu, {
                    show: sw === Ew.p.SOCIAL
                  }), (0, lw.jsx)(hj, {
                    show: sw === Ew.p.SEASON_PASS
                  }), sj && sw === Ew.A && (0, lw.jsx)(Fw.Suspense, {
                    fallback: null,
                    children: (0, lw.jsx)(sj.Body, {})
                  })]
                }), (0, lw.jsx)(Fw.Suspense, {
                  fallback: null,
                  children: (0, lw.jsx)(PP.d, {})
                }), !(0, kw.isMobileApp)() && (0, wP.m)() && (0, Zw.h)(aw.getPlayerRanks()) && (0, lw.jsx)(hw.c, {
                  ref: pP,
                  className: nw()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: ZP
                  }),
                  show: EP,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, lw.jsx)(iw.d, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: pP
                    },
                    showing: hP && EP,
                    verticalAlign: "center",
                    horizontalAlign: ZP ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  12807: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Aw,
      c: () => sw,
      d: () => aw
    });
    var Fw = Uw(2629),
      Dw = Uw(2683),
      uw = Uw(4357),
      jw = Uw(4321),
      pw = Uw(4367),
      ow = Uw(4441),
      Lw = Uw(4314),
      Kw = Uw(4334),
      tw = Uw(4325),
      ew = Uw(4359);
    const Qw = {
        ...Lw.y,
        hudId: "tasks"
      },
      hw = {
        ...Lw.l,
        hudId: "cosmetics"
      },
      Ew = {
        ...Lw.u,
        hudId: "scoreboard"
      },
      Zw = {
        ...Lw.p,
        hudId: "emotes"
      },
      gw = {
        ...Lw.q,
        hudId: "invite"
      },
      Ww = {
        ...Lw.I,
        hudId: "invite"
      },
      nw = {
        id: "CodeEditor",
        icon: "code",
        noaAction: null,
        open: () => {
          (0, jw.k)(Fw.gameBridge.lookup("localPos", null), "touch_button")
        }
      };

    function sw() {
      return function(ww, Pw) {
        const Uw = [...ww, ...Pw];
        return (0, ow.G)(pw.F).flatMap((ww => Uw.filter((Pw => Pw.hudId === ww))))
      }(function() {
        const ww = !!(0, tw.n)("canCustomiseChar"),
          Pw = [];
        return (0, Lw.F)() && Pw.push(Qw), ww && Pw.push(hw), Pw.push(Ew, Zw), Pw
      }(), function() {
        const ww = (0, Dw.h)("connectedGame", ew.c);
        return (0, uw.b)() ? [gw] : ww ? [Ww] : []
      }())
    }

    function aw() {
      const ww = sw();
      return pw.F.filter((Pw => !ow.m.has(Pw) || ww.some((ww => ww.hudId === Pw))))
    }

    function Aw() {
      return {
        rightOfCamera: (0, Kw.d)() ? Lw.w : null,
        leftEnd: null === (0, Lw.B)() ? null : nw
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);