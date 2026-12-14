export const id = 246;
export const ids = [246];
export const modules = {
  38725: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      LegacyEverythingMenu: () => Fq
    });
    var lY = bY(64),
      HY = bY(84),
      vY = bY(16),
      qY = bY(1900),
      BY = bY(1593),
      VY = bY(1929),
      yY = bY(38365),
      pY = bY(6682),
      ZY = bY(1517),
      fY = bY(802),
      CY = bY(1760),
      oY = bY(6057),
      FY = bY(438),
      xY = bY(6159),
      KY = bY(38374),
      eY = bY(1391),
      DY = bY.n(eY),
      GY = bY(1813),
      AY = bY(2750),
      LY = bY(1436),
      mY = bY(1418);

    function PY(YY) {
      return !!YY.iconElement || !!YY.faIcon
    }

    function rY(YY) {
      let {
        items: QY,
        link: bY,
        onClick: lY,
        selectedItemId: HY,
        className: vY,
        padStartsOnTab: BY = !0
      } = YY;
      const {
        t: VY
      } = (0, ZY.B)(), yY = (0, LY.t)(), pY = [];
      for (const qY of QY) {
        var fY;
        const YY = pY[pY.length - 1];
        var CY;
        if (YY && YY.title === (null !== (fY = qY.section) && void 0 !== fY ? fY : null)) YY.items.push(qY);
        else pY.push({
          title: null !== (CY = qY.section) && void 0 !== CY ? CY : null,
          items: [qY]
        })
      }
      const oY = yY && QY.every(PY);
      return (0, mY.jsxs)("div", {
        className: DY()("LegacyMenuSideBarBody", vY),
        "data-pad-tabs": "2",
        children: [pY.map(((YY, QY) => {
          var bY;
          return (0, mY.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [YY.title && (0, mY.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: VY(YY.title)
            }), YY.items.map((YY => {
              var QY;
              const bY = PY(YY);
              return (0, mY.jsxs)("div", {
                "data-pad-tab": !0,
                "data-menu-tab": YY.id,
                "data-pad-selected": HY === YY.id ? "true" : void 0,
                "data-pad-default-focus": BY && HY === YY.id || void 0,
                className: DY()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: HY === YY.id
                }),
                onClick: () => {
                  lY(YY.id)
                },
                children: [bY && (0, mY.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (QY = YY.iconElement) && void 0 !== QY ? QY : (0, mY.jsx)(GY.e, {
                    name: YY.faIcon
                  })
                }), (!yY || !bY) && (0, mY.jsx)("div", {
                  children: VY(YY.title)
                }), YY.redDot && (0, mY.jsx)(AY.c, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, YY.id)
            }))]
          }, null !== (bY = YY.title) && void 0 !== bY ? bY : QY)
        })), bY && (0, mY.jsxs)("div", {
          ...(0, qY.fb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": oY ? VY(bY.title) : void 0,
          title: oY ? VY(bY.title) : void 0,
          onClick: bY.onClick,
          children: [(0, mY.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, mY.jsx)(GY.e, {
              name: bY.faIcon
            })
          }), !oY && (0, mY.jsx)("div", {
            children: VY(bY.title)
          }), !oY && (0, mY.jsx)(GY.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var jY = bY(38447),
      cY = bY(3059),
      hY = bY(4485),
      wY = bY(2506),
      dY = bY(1843),
      gY = bY(12001),
      zY = bY(11803),
      iY = bY(2623),
      uY = bY(5431),
      OY = bY(105),
      WY = bY(1440),
      tY = bY(2974),
      EY = bY(5108),
      UY = bY(5103),
      NY = bY(5228);

    function IY() {
      const {
        t: YY
      } = (0, ZY.B)(), {
        partyInformation: QY
      } = (0, tY.k)();
      return (0, mY.jsx)(qY.H, {
        className: "PlayWithFriendsButton SmallTextLight PlayWithFriendsButtonIconOnly",
        showPress: !0,
        ariaLabel: YY("socialBar:playWithFriends"),
        title: YY("socialBar:playWithFriends"),
        analyticsClick: (0, UY.j)("in_game_menu", null !== QY),
        onClick: () => {
          (0, EY.c)()
        },
        children: (0, mY.jsx)(GY.e, {
          name: "user-group"
        })
      })
    }

    function sY() {
      const {
        gameState: YY
      } = (0, vY.o)(["gameState"]);
      return "inGame" !== YY || !OY.featureFlags.useSocialFeatures || (0, NY.c)() ? null : (0, mY.jsx)(IY, {})
    }
    var nY = bY(4393),
      MY = bY(1932),
      aY = bY(4904),
      XY = bY(38474),
      TY = bY(38417),
      RY = bY(4044),
      SY = bY(4414),
      JY = bY(38660),
      kY = bY(5672),
      YQ = bY(38665),
      QQ = bY(4347),
      bQ = bY(5085),
      lQ = bY(1393),
      HQ = bY(1406),
      vQ = bY(1626),
      qQ = bY(6744);

    function BQ(YY) {
      let {
        columnRef: QY,
        shown: bY = !0,
        ...HY
      } = YY;
      const vY = (0, lY.useRef)(null),
        {
          before: qY,
          after: BY
        } = (0, qQ.f)(vY, "y");
      return (0, lY.useLayoutEffect)((() => {
        const YY = vY.current,
          QY = YY.querySelector(".ActiveMenuSideBarBodyTab");
        if (!QY || 0 === YY.clientHeight) return;
        const bY = parseFloat(getComputedStyle(YY).scrollPaddingTop) || 0,
          lY = YY.getBoundingClientRect(),
          HY = QY.getBoundingClientRect();
        HY.top < lY.top + bY ? YY.scrollTop -= lY.top + bY - HY.top : HY.bottom > lY.bottom - bY && (YY.scrollTop += HY.bottom - (lY.bottom - bY))
      }), [HY.selectedItemId, bY]), (0, mY.jsxs)("div", {
        ref: QY,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, mY.jsx)("div", {
          ref: vY,
          className: DY()("LegacyMenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: qY,
            MenuSidebarScrollMoreBelow: BY
          }),
          children: (0, mY.jsx)(rY, {
            ...HY
          })
        }), BY && (0, mY.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, mY.jsx)(GY.e, {
            name: "angle-down"
          })
        })]
      })
    }
    var VQ = bY(3865),
      yQ = bY(1231),
      pQ = bY(4158),
      ZQ = bY(4809),
      fQ = bY(2547),
      CQ = bY(4063),
      oQ = bY(4072),
      FQ = bY(2213),
      xQ = bY(1914),
      KQ = bY(9493),
      eQ = bY(38071),
      DQ = bY(4369);

    function GQ(YY) {
      let {
        setApplySettingsCallback: QY
      } = YY;
      const {
        clientEscMenuOptions: bY
      } = (0, vY.o)(["clientEscMenuOptions"]), [HY, BY] = (0, lY.useState)(!1), [VY, yY] = (0, lY.useState)(!1), [pY, ZY] = (0, lY.useState)(6400), [fY, CY] = (0, lY.useState)(3600), [oY, FY] = (0, lY.useState)(!1), [xY, KY] = (0, lY.useState)(!1);

      function eY(YY) {
        const QY = "screenshot" === YY ? yY : BY;
        QY(!0);
        const bY = oY ? "normals" : xY ? "depth" : null;
        eQ.devTools.downloadScene(YY, {
          width: pY,
          height: fY,
          colouring: bY
        }).catch((YY => {
          console.error("Couldn't download the scene", YY)
        })).finally((() => {
          QY(!1)
        }))
      }
      return (0, mY.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, mY.jsxs)("div", {
          className: "SettingBox",
          children: [(0, mY.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, mY.jsx)(qY.e, {
            onClick: DQ.f,
            children: "Open Console"
          })]
        }), (0, mY.jsx)(KQ.c, {
          label: "Disable Ambient Occlusion",
          checked: bY.disableAmbientOcclusion,
          onClick: YY => {
            vY.d.setClientEscMenuOptions({
              disableAmbientOcclusion: YY
            }), QY((() => KQ.o))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), eQ.devTools.supports("ambientLight") && (0, mY.jsx)(KQ.k, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: bY.ambientLightIntensity,
          onChange: YY => {
            eQ.devTools.setAmbientLightIntensity(YY).then((() => {
              vY.d.setClientEscMenuOptions({
                ambientLightIntensity: YY
              })
            })).catch((YY => {
              console.error("Couldn't set the ambient light", YY)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), eQ.devTools.supports("weaponRaycasts") && (0, mY.jsx)(KQ.c, {
          label: "Show Weapon Raycasts",
          checked: bY.showWeaponRaycasts,
          onClick: YY => {
            vY.d.setClientEscMenuOptions({
              showWeaponRaycasts: YY
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, mY.jsx)(KQ.c, {
          label: "Hide Nametags",
          checked: bY.hideNametags,
          onClick: YY => {
            vY.d.setClientEscMenuOptions({
              hideNametags: YY
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), eQ.devTools.supports("sceneDownload") && (0, mY.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, mY.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, mY.jsx)(KQ.c, {
              label: "Apply normal-based coloring",
              checked: oY,
              onClick: YY => {
                FY(YY), YY && KY(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, mY.jsx)(KQ.c, {
              label: "Apply depth-based coloring",
              checked: xY,
              onClick: YY => {
                KY(YY), YY && FY(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, mY.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, mY.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, mY.jsx)(FQ.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (YY, QY) => {
                  const bY = parseInt(YY) || 6400;
                  ZY(bY)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: pY.toString()
              }), (0, mY.jsx)("span", {
                children: "X"
              }), (0, mY.jsx)(FQ.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (YY, QY) => {
                  const bY = parseInt(YY) || 3600;
                  CY(bY)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: fY.toString()
              })]
            }), (0, mY.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, mY.jsxs)(qY.e, {
                onClick: () => {
                  eY("screenshot")
                },
                disabled: VY,
                children: [VY && (0, mY.jsx)(xQ.d, {}), "Download Screenshot"]
              }), (0, mY.jsxs)(qY.e, {
                onClick: () => {
                  eY("glb")
                },
                disabled: HY,
                children: [HY && (0, mY.jsx)(xQ.d, {}), "Download GLB"]
              })]
            })]
          }), (0, mY.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    bY(38079);
    var AQ = bY(5443),
      LQ = bY(1447),
      mQ = bY(6931),
      PQ = bY(38081),
      rQ = bY(4695),
      jQ = bY(4707),
      cQ = bY(1968),
      hQ = bY(1577),
      wQ = bY(765),
      dQ = bY(2700),
      gQ = bY(2825),
      zQ = bY(1956),
      iQ = bY(446),
      uQ = bY(700),
      OQ = bY(4079),
      WQ = bY(2651),
      tQ = bY(6450),
      EQ = bY(38086),
      UQ = bY(38092),
      NQ = bY(6325),
      IQ = bY(4701),
      sQ = bY(38097),
      nQ = bY(4515),
      MQ = bY(38113),
      aQ = bY(38119),
      XQ = bY(1587),
      TQ = bY(1544),
      RQ = bY(38123),
      SQ = bY(5367),
      JQ = bY(4497),
      kQ = bY(4115);

    function Yb(YY) {
      let {
        showing: QY
      } = YY;
      const {
        t: bY
      } = (0, ZY.B)(), {
        data: lY,
        failed: HY
      } = (0, JQ.j)(SQ.f, QY);
      return 0 === (null === lY || void 0 === lY ? void 0 : lY.length) || null === lY && !HY ? null : (0, mY.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, mY.jsx)("div", {
          className: "AccountSettingsLabel",
          children: bY("paymentHistory:title")
        }), null === lY && HY && (0, mY.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: bY("paymentHistory:loadFailed")
        }), null !== lY && (0, mY.jsx)("ul", {
          className: "PaymentHistoryList",
          children: lY.map((YY => (0, mY.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, mY.jsx)(kQ.c, {
              entry: YY
            }), (0, mY.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, mY.jsx)("div", {
                children: (0, kQ.j)(bY, YY)
              }), (0, mY.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(YY.at).toLocaleDateString(), "number" === typeof YY.orderId && ` \xb7 ${bY("paymentHistory:order",{orderId:YY.orderId})}`]
              })]
            })]
          }, (0, SQ.d)(YY))))
        })]
      })
    }
    var Qb = bY(5039),
      bb = bY(1555),
      lb = bY(1776),
      Hb = bY(1180),
      vb = bY(1521),
      qb = bY(38105),
      Bb = bY(38129),
      Vb = bY(6963);

    function yb(YY) {
      let {
        showing: QY
      } = YY;
      const {
        userContext: bY,
        isUserContextUpdating: HY
      } = (0, WY.c)(), {
        t: BY
      } = (0, ZY.B)(), [VY, yY] = (0, lY.useState)(!1), [pY, oY] = (0, lY.useState)(null), [FY, xY] = (0, lY.useState)(null), KY = (0, lY.useRef)(QY);
      (0, lY.useEffect)((() => (KY.current = QY, () => {
        KY.current = !1
      })), [QY]);
      const eY = HY || VY,
        DY = VY || HY && (null === FY || void 0 === FY ? void 0 : FY.account) === bY.whamm;
      return (0, mY.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, mY.jsxs)(qY.R, {
          onClick: async function() {
            if (!VY) {
              yY(!0);
              try {
                const YY = await async function() {
                  const [YY, QY] = await Promise.all([(0, qb.c)(), Zb(bY)]);
                  if (!KY.current) return bb.d.ok();
                  const lY = (0, hQ.b)(bY.getPlayerName(), !OY.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await lb.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: lY
                        }
                      },
                      subtitle: (0, mY.jsx)(Bb.i, {
                        warning: pb(bY.hasLogin(), QY),
                        subscriptions: YY
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: QY ? BY("auth:deleteAccountTypedConfirm", {
                        playerName: lY
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return bb.d.ok();
                  const HY = await (0, LQ.postJsonWithMetricsCookiesAndJsonResponse)(`${vb.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: vY.d.get("gameState")
                  }, {
                    retries: 3
                  }, bY.getMetricsCookies());
                  if (HY.error) return bb.d.error(HY.error);
                  const {
                    deletion: qY
                  } = HY;
                  await lb.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, mY.jsx)(Bb.e, {
                      deletion: qY
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, fY.isDiscordClient)() && (await CY.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return Vb.d.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), xY({
                    account: bY.whamm
                  }), (0, mQ.f)(bY.whamm, {
                    keepStoredGuest: !0
                  }), bb.d.ok()
                }(), QY = YY.isError() ? YY.asError().message : null;
                oY(QY)
              } catch (YY) {
                console.error("Failed to delete account:", YY), oY(BY("auth:genericDeleteAccountError"))
              }
              yY(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: eY,
          children: [DY && (0, mY.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, mY.jsx)(xQ.d, {})
          }), BY("auth:deleteAccount")]
        }), pY && (0, mY.jsx)("div", {
          className: "DeleteAccountError",
          children: pY
        })]
      })
    }

    function pb(YY, QY) {
      return (0, fY.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : YY ? "auth:deleteAccountLossWarning" : QY ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function Zb(YY) {
      try {
        const {
          accountCreatedAt: QY
        } = await (0, Hb.h)(zQ.c.getPlayerProfile(YY, {
          lowerCaseName: YY.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== QY && Date.now() - QY >= 7 * iQ.i
      } catch (QY) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", QY), !0
      }
    }
    bY(38134);
    var fb = bY(5133),
      Cb = bY(6284),
      ob = bY(6281);

    function Fb(YY) {
      let {
        showing: QY
      } = YY;
      const {
        t: bY
      } = (0, ZY.B)(), {
        data: lY,
        failed: HY
      } = (0, JQ.j)(fb.e, QY), vY = null === lY ? null : (0, fb.f)(lY);
      return (0, mY.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, mY.jsx)("div", {
          className: "AccountSettingsLabel",
          children: bY("settingsMenu:blockedAndIgnoredPlayers")
        }), null === vY && !HY && (0, mY.jsx)(xQ.d, {}), null === vY && HY && (0, mY.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [bY("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, mY.jsx)(qY.e, {
            className: "SmallTextLight",
            onClick: () => {
              fb.e.refresh()
            },
            children: bY("general:tryAgain")
          })]
        }), 0 === (null === vY || void 0 === vY ? void 0 : vY.length) && (0, mY.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: bY("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== vY && vY.length > 0 && (0, mY.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: vY.map((YY => {
            let {
              name: QY,
              exclusion: lY
            } = YY;
            const HY = ob.i[lY];
            return (0, mY.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, mY.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: QY
              }), (0, mY.jsx)(qY.g, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, Cb.g)(HY, QY, {
                    chatMessage: null
                  })
                },
                children: bY(ob.j[HY].text)
              })]
            }, QY)
          }))
        })]
      })
    }
    const xb = (0, lY.memo)((function(YY) {
      var QY, bY;
      let {
        showing: HY,
        inGame: BY
      } = YY;
      const {
        t: VY,
        selectedLanguage: yY
      } = (0, ZY.B)(), {
        hideSocialLocationFrom: pY
      } = (0, vY.o)(["hideSocialLocationFrom"]), CY = (0, iY.usePurchasesAllowed)(), oY = (0, Qb.i)();
      (0, IQ.j)();
      const FY = (0, VQ.c)(),
        {
          userContext: xY,
          isUserContextUpdating: KY
        } = (0, WY.c)(),
        [eY, AY] = (0, lY.useState)(null !== (QY = xY.getPlayerName()) && void 0 !== QY ? QY : ""),
        [LY, PY] = (0, lY.useState)(null),
        rY = (0, iQ.nc)((0, ZY.p)(yY.code, "general:timeLeft"), xY.superRankInfo),
        jY = null === (bY = (0, MQ.e)(HY)) || void 0 === bY ? void 0 : bY.text,
        hY = Date.now(),
        wY = (0, WQ.j)(hY),
        dY = (0, OQ.v)(hY),
        gY = (0, WQ.g)(hY),
        zY = (0, OQ.n)(wY.id),
        {
          purchasing: uY,
          error: tY,
          purchase: EY
        } = (0, rQ.d)(jQ.c),
        UY = gY && (0, mY.jsxs)(qY.n, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, nQ.d)({
              productId: dY.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, mY.jsx)(OQ.k, {}), VY(zY.giftKey)]
        }),
        NY = (0, OQ.l)(xY.getPlayerRanks(), hY),
        IY = (0, OQ.r)(xY.superRankInfo, hY),
        sY = (0, UQ.e)(),
        nY = (0, NQ.e)(null !== IY && void 0 !== IY ? IY : hY, "superRankEnds:settingsLine"),
        aY = wY.id !== uQ.r.id || (0, iQ.Hc)(xY.superRankInfo),
        XY = aY && !NY && (0, iQ.Hc)(xY.superRankInfo) ? xY.superRankInfo : null,
        TY = rY ? VY("general:timeLeft", {
          time: rY
        }) : !(aY && CY) && jY,
        [RY, SY] = (0, lY.useState)(!1),
        [JY, kY] = (0, lY.useState)(!1),
        YQ = (0, lY.useRef)(null),
        QQ = (0, lY.useRef)(null);
      (0, AQ.c)(QQ, BY);
      const bQ = (0, lY.useRef)(null),
        HQ = (0, dQ.c)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        vQ = xY !== LQ.NULL_USER_CONTEXT && !xY.isLoggedIn(),
        qQ = vQ && 0 !== (null === HQ || void 0 === HQ ? void 0 : HQ.length),
        BQ = vQ && !xY.hasLogin(),
        [yQ, pQ] = (0, lY.useState)([]),
        [ZQ, fQ] = (0, lY.useState)(!1),
        CQ = xY.playerHasRank("youtuber"),
        oQ = (0, lY.useCallback)((() => zQ.c.getPlayerProfile(xY, {
          lowerCaseName: xY.getPlayerName().toLowerCase()
        }).then((YY => {
          pQ(YY.socialLinks)
        })).catch((YY => {
          console.error("Failed to refresh social links", YY)
        }))), [xY]);

      function eQ(YY) {
        YY !== eY && ((0, hQ.r)(YY) ? (YY = (0, hQ.v)(YY), PY(VY("homePage:nameCharacters"))) : PY(null), YQ.current && (YQ.current.value = YY), AY(YY))
      }
      return (0, lY.useEffect)((() => (!0 === HY ? (clearInterval(bQ.current), bQ.current = setInterval(FY, 1e3)) : clearInterval(bQ.current), () => {
        clearInterval(bQ.current)
      })), [HY, FY]), (0, lY.useEffect)((() => {
        var YY;
        AY(null !== (YY = xY.getPlayerName()) && void 0 !== YY ? YY : "")
      }), [xY]), (0, lY.useEffect)((() => {
        if (!HY || !CQ || KY) return;
        let YY = !1;
        return fQ(!0), pQ([]), zQ.c.getPlayerProfile(xY, {
          lowerCaseName: xY.getPlayerName().toLowerCase()
        }).then((QY => {
          YY || pQ(QY.socialLinks)
        })).catch((YY => {
          console.error("Failed to load social links", YY)
        })).finally((() => {
          YY || fQ(!1)
        })), () => {
          YY = !0
        }
      }), [HY, CQ, KY, xY]), (0, mY.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [BY && (0, mY.jsx)(XQ.c, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: VY("settingsMenu:accountSettingsInGameWarning")
        }), (0, mY.jsxs)("div", {
          ref: QQ,
          className: DY()("AccountSettingsLockable", {
            AccountSettingsLocked: BY
          }),
          "data-pad-ignore": BY || void 0,
          children: [(0, mY.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, mY.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [VY("homePage:discordNamePopupTitle"), (0, mY.jsxs)(cQ.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, wQ.g)({
                  name: xY.getPlayerName()
                }),
                onClick: () => {
                  lQ.c.close()
                },
                children: [(0, mY.jsx)(GY.e, {
                  name: "arrow-up-right-from-square"
                }), " ", VY("profileCard:viewProfile")]
              })]
            }), (0, mY.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, mY.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [OY.featureFlags.canChangeName && (0, mY.jsx)(FQ.b, {
                  className: "EnterName",
                  placeholderText: VY("homePage:enterName"),
                  maxLength: hQ.j,
                  defaultValue: eY,
                  onValueChange: YY => {
                    eQ(YY)
                  },
                  forcedText: RY || !OY.featureFlags.canChangeName ? eY : null,
                  blurOnEnter: !0,
                  domRef: YQ
                }), (0, mY.jsx)(qY.e, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    eQ((0, hQ.f)())
                  },
                  children: (0, mY.jsx)(GY.e, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !OY.featureFlags.canChangeName && (0, mY.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, hQ.b)(eY, !OY.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, mY.jsx)(qY.e, {
                className: "ChooseNameButton",
                disabled: RY || eY === xY.getPlayerName(),
                onClick: () => {
                  eY.length < hQ.n ? PY(VY("homePage:changeNameMinLengthError", {
                    length: hQ.n
                  })) : eY.length > hQ.j ? PY(VY("homePage:changeNameMaxLengthError", {
                    length: hQ.j
                  })) : (SY(!0), PY(null), (0, PQ.g)(xY, eY).then((YY => {
                    SY(!1), "taken" === YY.outcome ? PY(VY("homePage:nameTaken")) : "refused" === YY.outcome ? PY(YY.message) : "failed" === YY.outcome && PY(VY((0, PQ.f)(YY.failure)))
                  })))
                },
                children: VY("general:choose")
              })]
            }), LY && (0, mY.jsx)("div", {
              className: "ChooseAccNameError",
              children: LY
            })]
          }), (0, mY.jsx)(KQ.c, {
            label: (() => {
              if ((0, TQ.k)(pY)) {
                const YY = (0, ZY.p)(yY.code, "general:timeLeft"),
                  QY = (0, iQ.bb)(YY, Date.now(), pY + TQ.h);
                return `${VY("settingsMenu:hideSocialLocation")} (${VY("general:timeLeft",{time:QY})})`
              }
              return VY("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const YY = !(0, TQ.k)(pY);
              (0, MY.reportAnalyticsClick)({
                id: "social.hide_location",
                value: YY ? "on" : "off"
              }), kY(!0), zQ.c.setHideSocialLocation(xY, YY).then((() => {
                vY.d.set({
                  hideSocialLocationFrom: YY ? Date.now() : null
                })
              })).finally((() => {
                kY(!1)
              }))
            },
            checked: (0, TQ.k)(pY),
            disabled: JY
          }), CQ && (0, mY.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, mY.jsx)("div", {
              className: "AccountSettingsLabel",
              children: VY("settingsMenu:socialLinks")
            }), ZQ && (0, mY.jsx)(xQ.d, {}), !ZQ && (0, mY.jsx)(RQ.e, {
              socialLinks: yQ,
              editable: !0,
              userContext: xY,
              onLinksUpdated: oQ
            })]
          }), (0, mY.jsxs)("div", {
            className: "SettingBox",
            children: [(0, mY.jsx)("div", {
              className: "AccountSettingsLabel",
              children: VY(qQ ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, mY.jsx)(gQ.c, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), OY.featureFlags.useLogin && (null !== xY.loggedInInfo || xY.isLoggedIn()) && (0, mY.jsxs)(mY.Fragment, {
              children: [(0, mY.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, mY.jsxs)(qY.R, {
                onClick: () => {
                  (0, mQ.f)(xY.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: xY.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, mY.jsx)(GY.e, {
                  name: "right-from-bracket"
                }), VY("auth:signOut")]
              })]
            })]
          }), null !== XY && (0, mY.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, mY.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, mY.jsx)(OQ.g, {
                tierId: XY.tier
              })
            }), (0, mY.jsx)(sQ.e, {
              showing: HY
            })]
          }), !NY && CY && (0, mY.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, mY.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, mY.jsx)(OQ.g, {
                tierId: wY.id
              })
            }), null !== IY && (0, mY.jsx)(tQ.b, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: IY,
              timeLeft: sY ? nY : void 0
            }), (0, mY.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, mY.jsxs)(qY.n, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, cY.o)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, mY.jsx)(OQ.k, {}), VY(null !== IY ? "store:upgradeToHyperRank" : zY.getKey)]
              }), null !== IY && (0, mY.jsx)(EQ.c, {
                className: "AccountSettingsHyperRankProlong"
              }), UY]
            }), (0, mY.jsx)(Qb.d, {
              ...oY
            })]
          }), NY && (0, mY.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, mY.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, mY.jsx)(OQ.g, {
                tierId: wY.id
              }), TY && (0, mY.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", TY, ")"]
              })]
            }), aY && (0, mY.jsx)(sQ.e, {
              showing: HY
            }), CY && gY && (0, mY.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, iQ.Hc)(xY.superRankInfo) && (0, mY.jsx)(aQ.d, {
                subscribable: wY.id === uQ.g.id,
                days: dY.product.days,
                price: dY.price,
                buying: uY,
                onBuyDays: () => {
                  EY(dY.id, "accountSettings")
                }
              }), UY]
            }), tY && (0, mY.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: VY(tY)
            }), (0, mY.jsx)(Qb.d, {
              ...oY
            })]
          }), (0, mY.jsx)(Yb, {
            showing: HY
          }), OY.featureFlags.useSocialFeatures && (0, mY.jsx)(Fb, {
            showing: HY
          }), (0, mY.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, mY.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, mY.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: VY(Kb(BQ, qQ))
              }), (0, fY.isDiscordClient)() && (0, mY.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: VY("auth:discordActivityKickWarning")
              }), (0, mY.jsx)(yb, {
                showing: HY
              })]
            }), (0, mY.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: VY(BQ ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function Kb(YY, QY) {
      return YY ? QY ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    bY(38138);
    var eb = bY(38144),
      Db = bY(5223),
      Gb = bY(1561),
      Ab = bY(1882),
      Lb = bY(38155),
      mb = bY(38169);
    const Pb = [.8, .9, 1, 1.1, 1.25],
      rb = (0, lY.memo)((function(YY) {
        let {
          inGame: QY
        } = YY;
        const {
          t: bY,
          selectedLanguage: lY
        } = (0, ZY.B)(), {
          clientEscMenuOptions: HY,
          showDebugOverlay: qY,
          isTouchScreen: BY
        } = (0, vY.o)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), VY = (0, pQ.k)("hideCoordinates");
        let yY = "settingsMenu:showCoordinates",
          pY = "settingsMenu:showChunkCoordinates";

        function fY(YY) {
          const QY = new Intl.DisplayNames([YY], {
            type: "language"
          }).of(YY);
          return QY.charAt(0).toUpperCase() + QY.slice(1)
        }
        return VY && (yY = "settingsMenu:showCoordinatesHidden", pY = "settingsMenu:showChunkCoordinatesHidden"), (0, mY.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [QY && OY.featureFlags.canUseInviteLinks && (0, mY.jsxs)("div", {
            className: "SettingBox",
            children: [(0, mY.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: bY("settingsMenu:inviteLink")
            }), (0, mY.jsx)(eb.h, {})]
          }), (0, mY.jsxs)("div", {
            className: "SettingBox",
            children: [(0, mY.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: bY("settingsMenu:language")
            }), (0, mY.jsx)(Db.d, {
              options: Object.entries(ZY.i).map((YY => {
                let [QY, bY] = YY;
                return {
                  label: (0, mY.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, mY.jsx)("img", {
                      src: bY.flagImg,
                      alt: "flag"
                    }), (0, mY.jsxs)("span", {
                      children: [fY(QY), " ", (0, mY.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", QY, ")"]
                      })]
                    })]
                  }),
                  value: QY
                }
              })),
              value: lY.code,
              onChange: YY => {
                Gb.g.get().setCurrentLanguage(YY.value)
              }
            })]
          }), (0, mY.jsx)(KQ.g, {
            label: bY("settingsMenu:uiSize"),
            options: Pb.map((YY => ({
              value: String(YY),
              label: `${Math.round(100*YY)}%`
            }))),
            value: String(HY.uiSize),
            onChange: YY => {
              vY.d.setClientEscMenuOptions({
                uiSize: Number(YY)
              })
            },
            circleInfoText: bY("settingsMenu:uiSizeInfo")
          }), QY && BY && (0, mb.e)() && (0, mY.jsx)(Lb.b, {}), !(0, OY.isMobileApp)() && (0, Ab.i)() && OY.featureFlags.useForceRotateForceFullscreenOverlay && (0, mY.jsx)(KQ.c, {
            label: bY("settingsMenu:disableFullscreenMode"),
            checked: HY.disableFullscreen,
            onClick: YY => {
              vY.d.setClientEscMenuOptions({
                disableFullscreen: YY
              })
            }
          }), (0, mY.jsx)(KQ.c, {
            label: bY(yY),
            checked: HY.showCoordinates,
            onClick: YY => {
              vY.d.setClientEscMenuOptions({
                showCoordinates: YY
              })
            },
            disabled: VY
          }), (0, mY.jsx)(KQ.c, {
            label: bY(pY),
            checked: HY.showChunkCoordinates,
            onClick: YY => {
              vY.d.setClientEscMenuOptions({
                showChunkCoordinates: YY
              })
            },
            disabled: VY
          }), (0, mY.jsx)(KQ.c, {
            label: bY("settingsMenu:showFps"),
            checked: HY.showFPS,
            onClick: YY => {
              vY.d.setClientEscMenuOptions({
                showFPS: YY
              })
            }
          }), (0, mY.jsx)(KQ.c, {
            label: bY("settingsMenu:disableBunnyHopping"),
            checked: HY.disableBunnyHopping,
            onClick: YY => {
              vY.d.setClientEscMenuOptions({
                disableBunnyHopping: YY
              })
            }
          }), (0, CY.x)() && (0, mY.jsx)(KQ.c, {
            label: bY("settingsMenu:showChat"),
            checked: HY.showChat,
            onClick: YY => {
              vY.d.setClientEscMenuOptions({
                showChat: YY
              })
            }
          }), (0, mY.jsx)(KQ.c, {
            label: bY("settingsMenu:showDebugOverlay"),
            checked: qY,
            onClick: YY => {
              vY.d.set({
                showDebugOverlay: YY
              })
            }
          }), OY.featureFlags.useSocialFeatures && (0, mY.jsx)(KQ.c, {
            label: bY("settingsMenu:showFriendOnlineToasts"),
            checked: HY.showFriendOnlineToasts,
            onClick: YY => {
              vY.d.setClientEscMenuOptions({
                showFriendOnlineToasts: YY
              })
            }
          }), (0, mY.jsx)(KQ.c, {
            label: bY("settingsMenu:showNewItemIndicator"),
            checked: HY.showNewItemIndicator,
            onClick: YY => {
              vY.d.setClientEscMenuOptions({
                showNewItemIndicator: YY
              })
            }
          }), (0, mY.jsx)(KQ.c, {
            label: bY("settingsMenu:showTeamSymbols"),
            checked: HY.showTeamSymbols,
            onClick: YY => {
              vY.d.setClientEscMenuOptions({
                showTeamSymbols: YY
              })
            },
            circleInfoText: bY("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      jb = (0, lY.memo)((function() {
        const {
          t: YY
        } = (0, ZY.B)(), {
          soundVolume: QY,
          musicVolume: bY,
          clientEscMenuOptions: lY
        } = (0, vY.o)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, mY.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, mY.jsx)(KQ.k, {
            name: YY("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: bY,
            onChange: YY => {
              vY.d.set({
                musicVolume: Math.round(100 * YY) / 100
              })
            },
            format: YY => YY.toFixed(2)
          }), (0, mY.jsx)(KQ.k, {
            name: YY("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: QY,
            onChange: YY => {
              vY.d.set({
                soundVolume: Math.round(100 * YY) / 100
              })
            },
            format: YY => YY.toFixed(2)
          }), (0, mY.jsx)(KQ.c, {
            label: YY("settingsMenu:showSoundDirections"),
            checked: lY.showSoundDirections,
            onClick: YY => {
              vY.d.setClientEscMenuOptions({
                showSoundDirections: YY
              })
            },
            circleInfoText: YY("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var cb = bY(1141),
      hb = bY(38175),
      wb = bY(2860),
      db = bY(38177),
      gb = bY(3025);
    const zb = {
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
      ib = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function ub(YY) {
      let {
        setting: QY,
        value: bY
      } = YY;
      const {
        t: HY
      } = (0, ZY.B)(), vY = (0, wb.e)(), [qY, BY] = (0, lY.useState)(null), [VY, yY] = (0, lY.useState)(!1), [pY, fY] = (0, lY.useState)(null);
      return (0, lY.useEffect)((() => {
        "remindersOn" === QY && (0, gb.d)().then((YY => {
          vY.current && fY((() => YY))
        }), (YY => {
          console.error("Couldn't tell whether this device can take push notifications:", YY)
        }))
      }), [QY, vY]), (0, mY.jsx)(KQ.c, {
        className: DY()({
          DailyDropSettingFailed: VY
        }),
        label: HY(ib[QY].label),
        checked: null !== qY && void 0 !== qY ? qY : bY,
        note: VY ? HY("dailyDrop:settingFailed") : void 0,
        onClick: YY => {
          null === qY && (BY(YY), yY(!1), YY && null !== pY && pY().catch((YY => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", YY)
          })), (0, SY.s)("daily_drop.setting", `${ib[QY].reportAs}_${YY?"on":"off"}`), "remindersOn" === QY && (0, db.h)(), (0, SY.w)("hidden" === QY ? {
            hidden: YY
          } : {
            remindersOn: YY
          }).catch((YY => {
            console.error(`Failed to save the Lucky Skin Block's ${QY} setting:`, YY), vY.current && yY(!0)
          })).finally((() => {
            vY.current && BY(null)
          })))
        }
      })
    }
    const Ob = (0, lY.memo)((function() {
      const {
        t: YY
      } = (0, ZY.B)(), {
        clientEscMenuOptions: QY
      } = (0, vY.o)(["clientEscMenuOptions"]), {
        userContext: bY
      } = (0, WY.c)(), lY = bY.dailyDrop;
      return (0, mY.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [OY.featureFlags.useSocialFeatures && (0, mY.jsx)(KQ.g, {
          label: YY("notificationSettings:friendRequests"),
          options: cb.e.map((QY => ({
            value: QY,
            label: YY(zb[QY].label)
          }))),
          value: QY.friendRequestNotifications,
          onChange: YY => {
            vY.d.setClientEscMenuOptions({
              friendRequestNotifications: YY
            })
          },
          circleInfoText: (0, mY.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: cb.e.map((QY => (0, mY.jsxs)("div", {
              children: [(0, mY.jsx)("b", {
                children: YY(zb[QY].label)
              }), ": ", YY(zb[QY].info)]
            }, QY)))
          })
        }), null !== lY && (0, mY.jsxs)(mY.Fragment, {
          children: [(0, mY.jsx)(ub, {
            setting: "remindersOn",
            value: lY.remindersOn
          }), (0, mY.jsx)(ub, {
            setting: "hidden",
            value: lY.hidden
          })]
        }), (0, mY.jsx)(hb.e, {})]
      })
    }));
    var Wb = bY(38006),
      tb = bY(912),
      Eb = bY(1033),
      Ub = bY(1092),
      Nb = bY(5536),
      Ib = bY(5529),
      sb = bY(739),
      nb = bY(18),
      Mb = bY(38180),
      ab = bY(38189),
      Xb = bY(37999),
      Tb = bY(38205),
      Rb = bY(6621),
      Sb = bY(38225),
      Jb = bY(38229),
      kb = bY(38233),
      Yl = bY(29);

    function Ql(YY) {
      var QY, HY, qY;
      let {
        minChunkAddDist: BY,
        getValue: VY,
        onChange: yY,
        setApplySettingsCallback: pY
      } = YY;
      const {
        t: fY
      } = (0, ZY.B)(), {
        clientEscMenuOptions: CY
      } = (0, vY.o)(["clientEscMenuOptions", "showDistantNametags"]), oY = (0, lY.useRef)(CY.antiAliasing), xY = (0, lY.useRef)(CY.useWebGpu), [KY, eY] = (0, lY.useState)(null), [GY, AY] = (0, lY.useState)(!1), [LY, PY] = (0, lY.useState)((() => (0, Ib.g)(OY.featureFlags.settings.canUseShaderPacks))), [rY] = (0, lY.useState)((() => vY.d.isWebGpuDefaultOff())), [jY] = (0, lY.useState)(Eb.l), [cY] = (0, lY.useState)(Ub.e), [hY] = (0, lY.useState)((() => !0 === Yl.k.getItem(FY.vc)));
      (0, lY.useEffect)((() => {
        let YY = !1;
        return (0, OY.hasUsableWebGpuAdapter)().then((async QY => {
          const bY = !QY && await (0, kb.d)();
          YY || (eY(QY || bY), AY(bY))
        })), (0, Ib.k)(OY.featureFlags.settings.canUseShaderPacks) && (0, Nb.g)().then((async QY => {
          const lY = null !== QY && await async function(YY) {
            const [{
              isShaderPackActive: QY
            }, {
              loadPageShaderPackCompiler: lY
            }] = await Promise.all([bY.e(183).then((() => bY(9471))), Promise.all([bY.e(104), bY.e(176)]).then((() => bY(9432)))]);
            return QY(YY, await lY())
          }(QY);
          YY || PY(lY)
        })), () => {
          YY = !0
        }
      }), []);
      const wY = (!(LY && !hY) || !GY) && KY,
        dY = (0, ab.d)(CY.useWebGpu, wY, LY, rY, jY, cY),
        gY = (0, pQ.k)("lightingOverride"),
        zY = !(0, sb.E)(gY);
      let iY = "settingsMenu:enableLighting";
      zY && (iY = gY ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const uY = YY => {
          var QY, bY;
          const lY = null !== (QY = YY.antiAliasing) && void 0 !== QY ? QY : CY.antiAliasing,
            HY = null !== (bY = YY.useWebGpu) && void 0 !== bY ? bY : CY.useWebGpu,
            vY = lY !== oY.current || HY !== xY.current;
          pY(vY ? () => KQ.o : null)
        },
        WY = (0, pQ.k)("fogChunkDistanceOverride"),
        tY = (0, pQ.k)("fogBlockDistanceOverride"),
        EY = !(0, sb.E)(WY) || !(0, sb.E)(tY),
        UY = EY ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [NY, IY] = (0, Wb.d)(BY),
        [sY, nY] = (0, Jb.b)(BY),
        MY = fY("settingsMenu:chunkLoadDistanceDeviceLimit"),
        aY = Math.min(null !== (QY = VY("chunkHorizAddDist")) && void 0 !== QY ? QY : BY[0], sY),
        [XY] = (0, lY.useState)((() => (0, Xb.h)("chunkHorizAddDist"))),
        [TY] = (0, lY.useState)((() => (0, Xb.h)("chunkVertAddDist"))),
        RY = !EY && (0, Xb.c)(CY, aY);
      return (0, mY.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, mY.jsx)(KQ.k, {
          name: fY("settingsMenu:horizontalChunkLoadDistance"),
          min: BY[0],
          max: NY,
          selectableMax: sY,
          cappedNote: MY,
          cappedNoteOnPush: !0,
          formatLabel: (0, Xb.g)(sY, XY, BY),
          step: 1,
          initValue: aY,
          onChange: YY => {
            !0 === VY("showFog") && YY < VY("fogChunkDistance") && yY("fogChunkDistance", YY), yY("chunkHorizAddDist", YY, XY.toSave(YY, sY, BY)), nb.n.Rp("updatedChunkLoadDist")
          },
          circleInfoText: fY("settingsMenu:chunkLoadDistanceInfo")
        }), (0, mY.jsx)(KQ.k, {
          name: fY("settingsMenu:verticalChunkLoadDistance"),
          min: BY[1],
          max: IY,
          selectableMax: nY,
          cappedNote: MY,
          cappedNoteOnPush: !0,
          formatLabel: (0, Xb.g)(nY, TY, BY),
          step: 1,
          initValue: Math.min(null !== (HY = VY("chunkVertAddDist")) && void 0 !== HY ? HY : BY[1], nY),
          onChange: YY => {
            yY("chunkVertAddDist", YY, TY.toSave(YY, nY, BY)), nb.n.Rp("updatedChunkLoadDist")
          },
          circleInfoText: fY("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, mY.jsx)(KQ.c, {
          label: fY("settingsMenu:chunkFadeIn"),
          checked: CY.chunkFadeIn,
          onClick: YY => {
            vY.d.setClientEscMenuOptions({
              chunkFadeIn: YY
            })
          },
          circleInfoText: fY("settingsMenu:chunkFadeInInfo")
        }), eQ.devTools.supports("chunkBorders") && (0, mY.jsx)(KQ.c, {
          label: fY("settingsMenu:showChunkBorders"),
          checked: CY.showChunkBorders,
          onClick: YY => {
            vY.d.setClientEscMenuOptions({
              showChunkBorders: YY
            })
          },
          circleInfoText: fY("settingsMenu:showChunkBordersInfo")
        }), (0, mY.jsx)(KQ.c, {
          label: fY(iY),
          checked: CY.enableLighting,
          onClick: YY => {
            vY.d.setClientEscMenuOptions({
              enableLighting: YY
            })
          },
          disabled: zY
        }), (0, mY.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, mY.jsx)(KQ.c, {
            label: fY(UY),
            checked: CY.showFog,
            onClick: YY => {
              vY.d.setClientEscMenuOptions({
                showFog: YY
              })
            },
            disabled: EY,
            className: DY()({
              SettingBoxWarning: RY
            })
          }), (0, mY.jsx)(KQ.k, {
            name: fY("settingsMenu:fogChunkDistance"),
            min: BY[0],
            max: tb.f.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (qY = CY.fogChunkDistance) && void 0 !== qY ? qY : BY[0],
            onChange: YY => {
              vY.d.setClientEscMenuOptions({
                fogChunkDistance: YY
              }), nb.n.Rp("fogChunkDistanceChanged", YY)
            },
            circleInfoText: fY("settingsMenu:fogChunkDistanceInfo"),
            disabled: EY || !1 === VY("showFog"),
            className: DY()({
              SettingBoxWarning: RY
            })
          }), RY && (0, mY.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: fY("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, mY.jsx)(Mb.d, {}), (0, mY.jsx)(KQ.c, {
          label: fY("settingsMenu:disableViewBobbing"),
          checked: CY.disableBobbing,
          onClick: YY => {
            vY.d.setClientEscMenuOptions({
              disableBobbing: YY
            })
          },
          circleInfoText: fY("settingsMenu:disableViewBobbingInfo")
        }), (0, mY.jsx)(KQ.c, {
          label: fY("settingsMenu:antiAliasing"),
          checked: CY.antiAliasing,
          onClick: YY => {
            uY({
              antiAliasing: YY
            }), (0, Rb.k)("antiAliasing"), vY.d.setClientEscMenuOptions({
              antiAliasing: YY
            })
          },
          circleInfoText: fY("settingsMenu:antiAliasingInfo")
        }), (0, mY.jsx)(Tb.e, {}), (0, mY.jsx)(KQ.c, {
          label: fY("settingsMenu:pixelSmoothing"),
          checked: CY.pixelSmoothing,
          onClick: YY => {
            vY.d.setClientEscMenuOptions({
              pixelSmoothing: YY
            })
          },
          circleInfoText: fY("settingsMenu:pixelSmoothingInfo")
        }), (0, mY.jsx)(KQ.c, {
          label: fY("settingsMenu:distantNametags"),
          checked: (0, Sb.c)(),
          onClick: YY => {
            vY.d.set({
              showDistantNametags: YY
            })
          },
          circleInfoText: fY("settingsMenu:distantNametagsInfo")
        }), (0, mY.jsx)(KQ.c, {
          label: fY(dY.translationKey),
          checked: dY.checked,
          onClick: YY => {
            uY({
              useWebGpu: YY
            }), vY.d.setWebGpuSettingByToggle(YY)
          },
          circleInfoText: fY("settingsMenu:newWebGpuInfo"),
          disabled: dY.disabled
        })]
      })
    }
    var bl = bY(6617),
      ll = (bY(12031), bY(2520)),
      Hl = bY(2525),
      vl = bY(781),
      ql = bY(978),
      Bl = bY(2528),
      Vl = bY(2532),
      yl = bY(12034),
      pl = bY(12039),
      Zl = bY(12042),
      fl = bY(12047),
      Cl = bY(12054),
      ol = bY(12065),
      Fl = bY(12532);

    function xl() {
      var YY, QY, bY, lY;
      const HY = (0, Fl.i)(),
        vY = (0, Fl.c)();
      return (0, mY.jsx)(ol.e, {
        legacyRow: {
          rowIcons: HY,
          pinnedIcons: {
            rightOfCamera: null !== (YY = null === (QY = vY.rightOfCamera) || void 0 === QY ? void 0 : QY.icon) && void 0 !== YY ? YY : null,
            leftEnd: null !== (bY = null === (lY = vY.leftEnd) || void 0 === lY ? void 0 : lY.icon) && void 0 !== bY ? bY : null
          }
        }
      })
    }
    const Kl = [function() {
      return (0, mY.jsx)(ol.c, {
        Editor: xl
      })
    }, fl.e, Zl.e, function() {
      return (0, mY.jsx)(pl.c, {})
    }, Cl.b];

    function el() {
      return (0, mY.jsx)(mY.Fragment, {
        children: Kl.map(((YY, QY) => (0, mY.jsx)(YY, {}, QY)))
      })
    }
    var Dl = bY(12153),
      Gl = bY(6496);

    function Al() {
      const {
        t: YY
      } = (0, ZY.B)(), {
        isTouchScreen: QY,
        clientEscMenuOptions: bY,
        gameState: HY
      } = (0, vY.o)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), BY = (0, pQ.k)("ezBridging"), VY = (0, pQ.k)("ezTowering"), yY = "inGame" !== HY || !0 === BY, pY = (0, ql.f)(), fY = null !== pY && ("inGame" !== HY || !0 === VY), [, CY] = (0, lY.useReducer)((YY => YY + 1), 0), oY = (0, yl.g)(), [FY, xY] = (0, lY.useState)(Gl.g);
      return (0, mY.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [oY && (0, mY.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, mY.jsx)("div", {
            children: YY("controller:settingsControlsNote")
          }), (0, mY.jsx)(qY.Y, {
            onClick: () => {
              vY.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: YY("controller:settingsOpenController")
          })]
        }), (0, OY.isTouchscreen)() && !(0, OY.isMobile)() ? (0, mY.jsx)(mY.Fragment, {
          children: (0, mY.jsx)(KQ.c, {
            label: YY("settingsMenu:useTouchControls"),
            checked: FY,
            onClick: YY => {
              (0, Gl.d)(YY), xY(YY)
            }
          })
        }) : null, QY && (0, mY.jsx)(el, {}), (QY || oY) && (0, mY.jsx)(Dl.e, {}), yY && (0, mY.jsx)(KQ.c, {
          label: YY("settingsMenu:ezBridging"),
          checked: bY.ezBridging,
          onClick: YY => {
            vY.d.setClientEscMenuOptions({
              ezBridging: YY
            })
          },
          circleInfoText: YY("settingsMenu:ezBridgingInfo")
        }), fY && (0, mY.jsx)(KQ.c, {
          label: YY("settingsMenu:ezTowering"),
          checked: bY.ezTowering,
          onClick: YY => {
            vY.d.setClientEscMenuOptions({
              ezTowering: YY
            })
          },
          circleInfoText: YY("jump" === pY ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, mY.jsx)(KQ.c, {
          label: YY("settingsMenu:crouchToggle"),
          checked: bY.crouchIsToggle,
          onClick: YY => {
            vY.d.setClientEscMenuOptions({
              crouchIsToggle: YY
            })
          },
          circleInfoText: YY("settingsMenu:crouchToggleInfo")
        }), (0, mY.jsx)(KQ.c, {
          label: YY("settingsMenu:hideUiToggle"),
          checked: bY.hideUiIsToggle,
          onClick: YY => {
            vY.d.setClientEscMenuOptions({
              hideUiIsToggle: YY
            })
          },
          circleInfoText: YY("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, vl.c)() && (0, mY.jsx)(KQ.k, {
          name: YY("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: bY.touchscreenSensitivity,
          onChange: YY => {
            vY.d.setClientEscMenuOptions({
              touchscreenSensitivity: YY
            })
          }
        }), !(0, OY.isMobile)() && (0, mY.jsx)(KQ.k, {
          name: YY("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: bY.mouseSensitivity,
          onChange: YY => {
            vY.d.setClientEscMenuOptions({
              mouseSensitivity: YY
            })
          }
        }), !(0, OY.isMobile)() && (0, mY.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, mY.jsx)("div", {
            className: "SliderText",
            children: YY("settingsMenu:keyBindings")
          }), ll.g.map((QY => (0, mY.jsx)(Ll, {
            title: YY(QY.name.translationKey, QY.name.params),
            defaultOpen: ll.h.has(QY.id),
            children: QY.actions.map((YY => (0, mY.jsx)(ml, {
              noaAction: YY,
              forceUpdate: CY,
              clashesWith: QY.clashesWith,
              showPadGlyph: oY
            }, YY)))
          }, QY.name.translationKey))), (0, mY.jsx)(qY.R, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, ll.G)(), CY()
            },
            children: YY("controls:resetBindings")
          })]
        })]
      })
    }

    function Ll(YY) {
      let {
        title: QY,
        defaultOpen: bY,
        children: HY
      } = YY;
      const [vY, qY] = (0, lY.useState)(bY);
      return (0, mY.jsxs)("div", {
        className: DY()("ControlsSection", {
          Collapsed: !vY
        }),
        children: [(0, mY.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            qY(!vY)
          },
          children: [(0, mY.jsx)("div", {
            className: "ControlsSectionTitle",
            children: QY
          }), (0, mY.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), vY && (0, mY.jsx)("div", {
          className: "ControlsSectionRows",
          children: HY
        })]
      })
    }

    function ml(YY) {
      let {
        noaAction: QY,
        forceUpdate: bY,
        clashesWith: HY,
        showPadGlyph: vY
      } = YY;
      const {
        t: BY
      } = (0, ZY.B)(), VY = (0, Vl.e)(QY), [yY, pY] = (0, lY.useState)(!1), [fY, CY] = (0, lY.useState)("controls:clickToEnterNewBinding"), [oY, FY] = (0, lY.useState)(null), [xY, KY] = (0, lY.useState)(null), eY = (0, lY.useRef)(null);
      (0, lY.useEffect)((() => {
        yY && eY.current && eY.current.focus()
      }), [yY]);
      const GY = ll.v[QY].filter((YY => Hl.j[YY]));
      let AY = null;
      const LY = [],
        PY = HY.flatMap((YY => {
          var QY, bY;
          return null !== (QY = null === (bY = ll.g.find((QY => QY.id === YY))) || void 0 === bY ? void 0 : bY.actions) && void 0 !== QY ? QY : []
        }));
      for (const lY of PY) {
        if (lY === QY) continue;
        const YY = ll.v[lY];
        for (const QY of YY) GY.includes(QY) && LY.push(BY(ll.x[lY].translationKey, ll.x[lY].params))
      }
      LY.length > 0 && (AY = BY("controls:sharedBindingsWarning") + " ", AY += LY.join(", "));
      const rY = () => {
          pY(!1), FY(null), CY("controls:clickToEnterNewBinding"), KY(null)
        },
        jY = () => "BindingInput_" + QY;
      return (0, mY.jsxs)(XQ.c, {
        level: 3,
        surface: "panel",
        className: DY()("ControlRow", {
          WarningBorder: null !== AY
        }),
        children: [(0, mY.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, mY.jsxs)("div", {
            className: "ControlName",
            children: [BY(ll.x[QY].translationKey, ll.x[QY].params), vY && VY && (0, mY.jsx)(Bl.b, {
              glyph: VY,
              className: "ControlPadGlyph"
            })]
          }), (0, mY.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, mY.jsxs)("div", {
              className: "ControlBindingsList",
              children: [GY.map((YY => (0, mY.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, mY.jsx)("div", {
                  children: (0, ll.l)(YY)
                }), (0, mY.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const lY = (0, ll.B)(QY, YY);
                    lY.isError() ? KY(lY.asError().message) : KY(null), bY()
                  },
                  children: "\xd7"
                })]
              }, YY))), !yY && (0, mY.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  pY(!0), KY(null)
                },
                children: (0, mY.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), yY && (0, mY.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, mY.jsxs)("div", {
                className: "InputContainer",
                children: [(0, mY.jsx)("div", {
                  className: "InputOverlay",
                  children: oY ? (0, ll.l)(oY) : (0, mY.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: BY(fY)
                  })
                }), (0, mY.jsx)("input", {
                  ref: eY,
                  id: jY(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: YY => {
                    if ("Escape" === YY.code) return rY(), YY.preventDefault(), void YY.stopPropagation();
                    const QY = YY.code;
                    Hl.e.includes(QY) ? (KY(null), FY(QY)) : (KY("controls:keyIsReserved"), FY(null)), YY.preventDefault(), YY.stopPropagation()
                  },
                  onMouseDown: YY => {
                    const QY = "Mouse" + (YY.button + 1);
                    document.activeElement && document.activeElement.id === jY() ? Hl.e.includes(QY) ? (KY(null), FY(QY)) : (KY("controls:keyIsReserved"), FY(null)) : CY("controls:enterNewBinding"), YY.stopPropagation()
                  },
                  onBlur: () => {
                    CY("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, mY.jsx)(qY.e, {
                onPointerDown: YY => {
                  YY.preventDefault()
                },
                onClick: () => {
                  (0, ll.d)(QY, oY), bY(), rY()
                },
                className: "ControlBindingAddButton",
                disabled: null === oY,
                children: BY("general:add")
              }), (0, mY.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  rY()
                },
                children: "\xd7"
              })]
            }), xY && (0, mY.jsx)("div", {
              className: "ControlBindingError",
              children: BY(xY)
            })]
          })]
        }), AY && (0, mY.jsx)("div", {
          className: "ControlRowWarning",
          children: AY
        })]
      })
    }
    bY(38239);
    var Pl = bY(38244),
      rl = bY(38246),
      jl = bY(38254),
      cl = bY(38265),
      hl = bY(38280),
      wl = bY(38287),
      dl = bY(38296);
    let gl = "sky";

    function zl(YY) {
      let {
        showing: QY
      } = YY;
      const {
        t: bY
      } = (0, ZY.B)(), {
        isTouchScreen: HY,
        gameState: BY,
        clientEscMenuOptions: VY
      } = (0, vY.o)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), yY = (0, dl.l)(), [pY, fY] = (0, lY.useState)(gl), CY = YY => {
        gl = YY, fY(YY)
      }, [oY, FY] = (0, lY.useState)(!1);
      return (0, lY.useEffect)((() => {
        QY || FY(!1)
      }), [QY]), (0, mY.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, mY.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, mY.jsx)(hl.c, {
            className: "CrosshairPreviewStage",
            settings: yY,
            touch: HY,
            backdrop: pY,
            label: bY("crosshairSettings:preview"),
            children: (0, mY.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, mY.jsx)(cl.e, {
                backdrop: pY,
                onChange: CY
              }), (0, mY.jsxs)(qY.Y, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  FY(!0)
                },
                children: [(0, mY.jsx)(GY.e, {
                  name: "expand"
                }), " ", bY("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, mY.jsx)("div", {
          className: "SettingBox",
          children: (0, mY.jsx)(cl.i, {
            settings: yY,
            touch: HY,
            backdrop: pY,
            onChange: dl.e
          })
        }), (0, mY.jsx)(wl.d, {
          settings: yY,
          onChange: dl.e
        }), HY && (0, mY.jsx)(pl.c, {
          note: (0, Pl.e)(HY, VY.touchActionButtons) ? bY("crosshairSettings:touchNote") : void 0
        }), (0, mY.jsx)(rl.e, {
          settings: yY,
          onChange: dl.e
        }), oY && (0, mY.jsx)(jl.c, {
          settings: yY,
          touch: HY,
          backdrop: pY,
          onBackdrop: CY,
          inGame: "inGame" === BY,
          onChange: dl.e,
          onClose: () => {
            FY(!1)
          }
        })]
      })
    }
    var il = bY(1850),
      ul = bY(7660),
      Ol = bY(38302),
      Wl = bY(1897),
      tl = bY(2494);
    const El = {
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
        icon: bY(4899).e,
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
      Cf: {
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

    function Ul() {
      return Promise.all([bY.e(104), bY.e(176), bY.e(175), bY.e(171), bY.e(346)]).then((() => bY(44835))).then((YY => ({
        default: YY.LegacyShaderPackCategory
      })), (YY => (console.error("Failed to load the shader pack settings", YY), {
        default: Nl
      })))
    }

    function Nl() {
      const {
        t: YY
      } = (0, ZY.B)();
      return (0, mY.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: YY("shaderPack:tabLoadFailed")
      })
    }
    var Il = bY(898);
    const sl = /party\s*voice/i;
    let nl = !1;

    function Ml(YY) {
      return Object.keys(YY).some((YY => YY.startsWith("__reactFiber$")))
    }
    const al = ".LegacyMenuSideBarBody, .MenuSideBarSection";

    function Xl(YY) {
      var QY;
      return (null !== (QY = YY.textContent) && void 0 !== QY ? QY : "").replace(/\s+/g, " ").trim()
    }

    function Tl(YY) {
      for (const QY of function(YY) {
          const QY = new Set;
          for (const bY of YY.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) QY.add(bY);
          for (const bY of [YY, ...YY.querySelectorAll(al)])
            for (const YY of bY.children) QY.add(YY);
          return [...QY]
        }(YY))
        if (!Ml(QY) || !QY.matches(al) && sl.test(Xl(QY))) return QY;
      return null
    }

    function Rl(YY) {
      return YY.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const Sl = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Jl(YY) {
      const QY = document.createTreeWalker(YY, NodeFilter.SHOW_TEXT, {
        acceptNode: YY => {
          var QY, bY;
          return Sl.has(null !== (QY = null === (bY = YY.parentElement) || void 0 === bY ? void 0 : bY.tagName.toUpperCase()) && void 0 !== QY ? QY : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let vY = QY.nextNode(); null !== vY; vY = QY.nextNode()) {
        var bY;
        const YY = (null !== (bY = vY.textContent) && void 0 !== bY ? bY : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== YY) {
          var lY, HY;
          return (null !== (lY = null === (HY = YY.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === HY ? void 0 : HY[0]) && void 0 !== lY ? lY : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function kl(YY, QY) {
      const bY = Rl(QY).slice(0, 40) || "blank";
      return `${(Rl(YY.toLowerCase())||"none").slice(0,Math.max(23,Il.bb-1-bY.length))}:${bY}`.slice(0, Il.bb)
    }
    var YH = bY(38020),
      QH = (bY(38320), bY(38012)),
      bH = bY(2116),
      lH = bY(4846),
      HH = bY(38325),
      vH = bY(38334),
      qH = bY(38337),
      BH = bY(38346);

    function VH(YY, QY, bY) {
      return YY.attachmentsRefused && QY > 0 ? "feedback:sentWithoutAttachments" : YY.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : vH.s[bY]
    }

    function yH(YY) {
      let {
        shown: QY,
        onSent: bY
      } = YY;
      const {
        t: HY
      } = (0, ZY.B)(), {
        gameState: BY
      } = (0, vY.o)(["gameState"]), VY = (0, QH.i)(), [yY] = (0, lY.useState)(HH.k), {
        opened: pY
      } = yY, [fY, CY] = (0, lY.useState)(pY.kind), [oY, FY] = (0, lY.useState)(pY.categories), [xY, KY] = (0, lY.useState)(pY.severities), [eY, DY] = (0, lY.useState)(pY.text), [GY, AY] = (0, lY.useState)(pY.game), [LY, PY] = (0, lY.useState)([]), [rY, jY] = (0, lY.useState)(!1), [cY, hY] = (0, lY.useState)(null), [wY, dY] = (0, lY.useState)(0), gY = (0, lY.useRef)(!0), zY = (0, lY.useRef)(QY);
      zY.current = QY;
      const iY = (0, lY.useRef)(!1),
        uY = (0, lY.useRef)(pY);
      uY.current = {
        kind: fY,
        categories: oY,
        severities: xY,
        text: eY,
        game: GY
      }, (0, lY.useEffect)((() => () => {
        gY.current = !1, iY.current || (0, HH.m)(uY.current, yY)
      }), [yY]);
      const OY = "bug" === fY,
        WY = oY[fY],
        tY = xY[fY],
        EY = eY.trim(),
        UY = EY.length >= VY.minTextLength,
        NY = null !== WY && UY && !rY,
        IY = "inGame" !== BY,
        sY = (0, qH.h)(),
        nY = (0, vH.p)(VY),
        MY = async () => {
          if (null === WY || !NY) return;
          jY(!0), hY(null);
          const YY = GY.trim(),
            QY = {
              kind: fY,
              category: WY,
              ...null === tY ? {} : {
                severity: tY
              },
              text: EY,
              files: LY,
              ...IY && "" !== YY ? {
                game: YY
              } : {}
            },
            lY = uY.current;
          let HY;
          iY.current = !0, (0, HH.n)(lY, yY.owner);
          try {
            HY = await (0, QH.r)(QY)
          } catch (qY) {
            console.warn("The feedback form's report threw", qY), HY = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === HY.ok) return (0, HH.d)(lY), bH.j.showMessage({
            translationKey: VH(HY, LY.length, fY)
          }), void bY();
          if (!gY.current || !zY.current) {
            const YY = "disabled" === HY.reason ? "feedback:disabled" : (0, HH.g)(lY) ? "feedback:failedKept" : "feedback:failed";
            bH.j.showMessage({
              translationKey: YY
            })
          }
          if (!gY.current) return;
          const vY = function(YY, QY) {
            switch (YY.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return (0, vH.r)(YY.refusal, QY);
              default:
                return "feedback:failed"
            }
          }(HY, VY);
          iY.current = !1, jY(!1), hY(vY)
        }, aY = OY ? QH.d.map((YY => ({
          value: YY,
          label: HY(vH.e[YY])
        }))) : QH.e.map((YY => ({
          value: YY,
          label: HY(vH.k[YY])
        })));
      return (0, mY.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, mY.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: rY,
          children: (0, mY.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, mY.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, mY.jsx)(lH.e, {
                className: "PlayerFeedbackKind",
                ariaLabel: HY("feedback:title"),
                options: QH.f.map((YY => ({
                  value: YY,
                  label: HY(vH.m[YY])
                }))),
                value: fY,
                onChange: CY
              })
            }), (0, mY.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, mY.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: HY("feedback:type")
              }), (0, mY.jsx)(Db.d, {
                options: aY,
                value: null !== WY && void 0 !== WY ? WY : "",
                placeholder: HY("feedback:chooseType"),
                disabled: rY,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: YY => {
                  if (OY && "social" === YY.value) return dY(wY + 1), void(0, BH.e)(BY);
                  FY(OY ? {
                    ...oY,
                    bug: YY.value
                  } : {
                    ...oY,
                    feedback: YY.value
                  })
                }
              }, `${fY}-${wY}`)]
            }), (0, mY.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, mY.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: HY(vH.w[fY])
              }), (0, mY.jsx)(lH.e, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: HY(vH.w[fY]),
                options: QH.k.map((YY => ({
                  value: YY,
                  label: HY(vH.u[fY][YY])
                }))),
                value: tY,
                onChange: YY => {
                  KY({
                    ...xY,
                    [fY]: YY
                  })
                }
              })]
            }), IY && (0, mY.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, mY.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: HY("general:game")
              }), (0, mY.jsx)(FQ.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: pY.game,
                placeholderText: HY("feedback:gamePlaceholder"),
                ariaLabel: HY("feedback:gamePlaceholder"),
                onValueChange: AY
              })]
            }), (0, mY.jsx)(FQ.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: VY.maxTextLength,
              defaultValue: pY.text,
              placeholderText: HY(vH.h[fY]),
              ariaLabel: HY(vH.h[fY]),
              onValueChange: DY
            }), (0, mY.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, mY.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!UY && HY("feedback:tooShort", nY), UY && null === WY && HY("feedback:chooseTypeToSend")]
              }), (0, mY.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${eY.length} / ${VY.maxTextLength}`
              })]
            }), sY && (0, mY.jsx)(qH.e, {
              files: LY,
              onChange: PY,
              limits: VY,
              disabled: rY
            }), OY && (0, mY.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: HY("feedback:playerReportNote")
            })]
          })
        }), null !== cY && (0, mY.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: HY(cY, nY)
        }), (0, mY.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, mY.jsx)(qY.e, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              MY()
            },
            disabled: !NY,
            loading: rY,
            children: HY("feedback:send")
          })
        })]
      })
    }

    function pH(YY) {
      let {
        showing: QY
      } = YY;
      const [bY, HY] = (0, lY.useState)(0);
      return (0, lY.useEffect)((() => {
        QY && (0, YH.c)()
      }), [QY]), (0, mY.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, mY.jsx)(yH, {
          shown: QY,
          onSent: () => {
            HY((YY => YY + 1))
          }
        }, bY)
      })
    }
    var ZH = bY(38008);
    const fH = (0, lY.lazy)((() => bY.e(339).then((() => bY(43691))).then((YY => ({
        default: YY.BloxdInformation
      }))))),
      CH = (0, lY.lazy)(Ul);

    function oH(YY) {
      return YY ? "general" : "account"
    }
    const FH = new Map,
      xH = (0, lY.memo)((function(YY) {
        let {
          show: QY,
          setBeforeResumeCallback: bY
        } = YY;
        (0, ZQ.c)();
        const {
          gameState: HY,
          openSettingsCategory: BY
        } = (0, vY.o)(["gameState", "openSettingsCategory"]), {
          userContext: VY
        } = (0, WY.c)(), {
          t: yY
        } = (0, ZY.B)(), pY = (0, VQ.c)(), CY = (0, ZH.e)(), oY = (0, pQ.k)("minChunkAddDist"), xY = "inGame" === HY, [KY, eY] = (0, lY.useState)(oH(xY)), [DY, AY] = (0, lY.useState)(null), [LY, PY] = (0, lY.useState)([]), rY = (0, lY.useRef)(function() {
          const YY = new Date,
            QY = 6 * (YY.getMonth() + YY.getDate()) % FY.z.length;
          return [...FY.z, ...FY.z].slice(QY, QY + 6)
        }()), jY = (0, lY.useRef)(null), cY = (0, lY.useRef)(null), hY = (0, Wl.f)(il.l, (0, il.d)()), wY = Object.keys(El).filter((YY => {
          switch (YY) {
            case "replayViewer":
              return xY;
            case "developerTools":
              return (0, yQ.d)(VY);
            case "texturePack":
              return OY.featureFlags.settings.canChangeTexturePack;
            case "Cf":
              return OY.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return OY.featureFlags.useSocialFeatures || null !== VY.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== fY.siteUsed;
            case "controller":
              return OY.featureFlags.useControllerSupport && (hY || "controller" === KY);
            case "feedback":
              return CY;
            default:
              return !0
          }
        }));
        (0, Wl.e)("toggleFullCoordinateOverlay", (() => {
          const YY = (0, Xb.f)("showCoordinates") && (0, Xb.f)("showChunkCoordinates") && (0, Xb.f)("showFPS");
          (0, Xb.j)("showCoordinates", !YY), (0, Xb.j)("showChunkCoordinates", !YY), (0, Xb.j)("showFPS", !YY), pY()
        })), (0, Wl.e)("updatedChunkLoadDist", (() => {
          pY()
        })), (0, lY.useEffect)((() => {
          if (AY(null), null === vY.d.get("openSettingsCategory")) {
            const YY = (0, dY.k)() ? FH.get(xY) : void 0;
            eY(YY && wY.includes(YY) ? YY : oH(xY))
          }
        }), [QY]), (0, lY.useEffect)((() => {
          if (QY && cY.current) return function(YY) {
            if (nl) return () => {};
            let QY = null,
              bY = null;
            const lY = () => {
                var YY;
                null !== bY && (clearTimeout(bY), bY = null), null === (YY = QY) || void 0 === YY || YY.disconnect(), QY = null
              },
              HY = () => {
                const QY = Tl(YY);
                null !== QY && (nl = !0, lY(), (0, MY.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: kl(window.location.hostname, Jl(QY))
                }))
              };
            return bY = setTimeout((() => {
              bY = null, HY(), nl || (QY = new MutationObserver(HY), QY.observe(YY, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), lY
          }(cY.current)
        }), [QY]), (0, lY.useEffect)((() => {
          null !== BY && (eY(BY), FH.set(xY, BY), vY.d.set({
            openSettingsCategory: null
          }))
        }), [BY, xY]), (0, lY.useLayoutEffect)((() => {
          jY.current && (jY.current.scrollTop = 0)
        }), [KY, QY]), (0, lY.useEffect)((() => {
          "updateLog" === KY && (0, oQ.c)().then(PY)
        }), [KY]), (0, lY.useEffect)((() => {
          if ((0, sb.E)(oY)) return;
          const [YY, QY] = (0, bl.h)(), [bY, lY] = (0, Wb.d)(oY), HY = (0, tl.g)(oY[0], YY, bY), vY = (0, tl.g)(oY[1], QY, lY);
          fQ.gameBridge.send("setChunkAddDistance", {
            horizontal: HY,
            vertical: vY
          })
        }), [oY]);
        const gY = (0, lY.useCallback)((async () => {
          DY && (await DY(), AY(null))
        }), [DY]);

        function zY() {
          lQ.c.close()
        }
        return (0, lY.useEffect)((() => {
          bY((() => gY))
        }), [gY, bY]), (0, mY.jsxs)("div", {
          className: "LegacySettingsMenu Menu",
          style: QY ? {} : {
            display: "none"
          },
          children: [(0, mY.jsx)(BQ, {
            columnRef: cY,
            shown: QY,
            items: wY.map((YY => {
              const QY = El[YY].icon;
              return {
                id: YY,
                faIcon: "string" === typeof QY ? QY : void 0,
                iconElement: "string" === typeof QY ? void 0 : (0, mY.jsx)(QY, {}),
                title: yY(El[YY].displayName),
                redDot: !1
              }
            })),
            selectedItemId: KY,
            onClick: YY => {
              !async function(YY) {
                await gY(), eY(YY), FH.set(xY, YY)
              }(YY)
            }
          }), (0, mY.jsxs)("div", {
            ref: jY,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === KY && (0, mY.jsx)(xb, {
              showing: QY,
              inGame: xY
            }), "general" === KY && (0, mY.jsx)(rb, {
              inGame: xY
            }), "audio" === KY && (0, mY.jsx)(jb, {}), "notifications" === KY && (0, mY.jsx)(Ob, {}), "graphics" === KY && (0, mY.jsx)(Ql, {
              minChunkAddDist: null !== oY && void 0 !== oY ? oY : [2, 2],
              getValue: Xb.f,
              onChange: Xb.j,
              setApplySettingsCallback: AY
            }), "controls" === KY && (0, mY.jsx)(Al, {}), "crosshair" === KY && (0, mY.jsx)(zl, {
              showing: QY
            }), "controller" === KY && OY.featureFlags.useControllerSupport && (0, mY.jsx)(yl.c, {}), OY.featureFlags.settings.canChangeTexturePack && "texturePack" === KY && (0, mY.jsx)(ul.c, {}), OY.featureFlags.settings.canUseShaderPacks && "Cf" === KY && (0, mY.jsx)(lY.Suspense, {
              fallback: null,
              children: (0, mY.jsx)(CH, {
                setApplySettingsCallback: AY
              })
            }), "updateLog" === KY && (0, mY.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, mY.jsx)("div", {
                className: "UpdateLogsContainer",
                children: LY.map(((YY, QY) => (0, mY.jsx)(CQ.d, {
                  updateLog: YY,
                  index: QY,
                  close: zY
                }, QY)))
              })
            }), "information" === KY && (0, mY.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, mY.jsx)(lY.Suspense, {
                fallback: null,
                children: (0, mY.jsx)(fH, {})
              })
            }), "alternativeDomains" === KY && (0, mY.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, mY.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: yY("settingsMenu:unblockedDomainsDescription")
              }), (0, mY.jsx)("div", {
                className: "AlternativeDomainsList",
                children: rY.current.map((YY => (0, mY.jsxs)(qY.e, {
                  onClick: () => {
                    window.open(`https://${YY}`)
                  },
                  children: [(0, mY.jsx)(GY.e, {
                    name: "arrow-up-right-from-square"
                  }), " ", YY]
                }, YY)))
              })]
            }), "replayViewer" === KY && (0, mY.jsx)(Ol.c, {}), "developerTools" === KY && (0, mY.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, mY.jsx)(GQ, {
                setApplySettingsCallback: AY
              })
            }), "feedback" === KY && (0, mY.jsx)(pH, {
              showing: QY
            }), null !== DY && (0, mY.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, mY.jsx)(qY.e, {
                className: "SettingsMenuRightFooterButton",
                onClick: gY,
                children: yY("general:apply")
              })
            })]
          })]
        })
      }));
    var KH = bY(4719),
      eH = bY(3140);
    const DH = (0, lY.lazy)((() => (0, KH.c)((YY => YY.loadCharacterCustomisationUI()), (YY => YY.CharacterCustomisationUI))));

    function GH(YY) {
      var QY, bY, HY;
      let {
        show: vY
      } = YY;
      const {
        userContext: qY
      } = (0, WY.c)(), BY = (0, iY.usePurchasesAllowed)(), VY = (0, lY.useRef)(null);
      var yY, pY;
      qY !== LQ.NULL_USER_CONTEXT && (null === (QY = VY.current) || void 0 === QY ? void 0 : QY.whamm) !== qY.whamm && (VY.current = {
        whamm: qY.whamm,
        mountKey: (null !== (yY = null === (pY = VY.current) || void 0 === pY ? void 0 : pY.mountKey) && void 0 !== yY ? yY : -1) + 1
      });
      const [ZY, fY] = (0, lY.useState)("characters"), [CY, oY] = (0, lY.useState)({
        tab: "characters",
        seq: 0
      }), xY = YY => {
        oY((QY => ({
          tab: YY,
          seq: QY.seq + 1
        })))
      };
      (0, Wl.e)("openCustomisationTab", xY);
      const KY = null !== (0, bQ.g)(),
        eY = qY.getOwnedCosmeticPacks(),
        DY = FY.Zb.filter((YY => "pet" === YY || "aura" === YY || "hands" === YY || "walk" === YY ? KY || (0, eH.w)(YY).some((QY => QY !== `${YY}_none` && (0, eH.G)(YY, QY, eY))) : "cape" !== YY && "nameColour" !== YY || ((0, uQ.e)(qY.getPlayerRanks()) || BY || "cape" === YY && (0, eH.w)(YY).some((QY => !(0, eH.y)(YY, QY) && (0, eH.G)(YY, QY, eY)))))).join(),
        GY = (0, lY.useMemo)((() => DY.split(",")), [DY]);
      if (!vY) return null;
      const AY = GY.map((YY => ({
        id: YY,
        faIcon: FY.G[YY],
        title: FY.K[YY],
        redDot: !1
      })));
      return (0, mY.jsxs)("div", {
        className: "Menu LegacyCharCustomisation",
        children: [(0, mY.jsx)(BQ, {
          items: AY,
          selectedItemId: ZY,
          onClick: YY => {
            xY(YY)
          }
        }), (0, mY.jsx)("div", {
          className: "MenuBody",
          children: (0, mY.jsx)(lY.Suspense, {
            fallback: (0, mY.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, mY.jsx)(xQ.d, {})
            }),
            children: (0, mY.jsx)(DH, {
              sections: GY,
              jump: CY,
              onSectionShown: fY
            }, null !== (bY = null === (HY = VY.current) || void 0 === HY ? void 0 : HY.mountKey) && void 0 !== bY ? bY : 0)
          })
        })]
      })
    }
    var AH = bY(38449),
      LH = bY(4179);
    const mH = (0, lY.lazy)((() => Promise.resolve().then((() => bY(6939))).then((YY => YY.inGameUiLoaded().then((() => bY.e(141).then((() => bY(44842))).then((YY => ({
        default: YY.LegacyLobbyLeaderboard
      }))))))))),
      PH = (0, lY.lazy)((() => Promise.all([bY.e(312), bY.e(342), bY.e(347)]).then((() => bY(44848))).then((YY => ({
        default: YY.LegacyLobbyManageView
      })))));

    function rH(YY) {
      let {
        show: QY
      } = YY;
      return QY ? (0, mY.jsx)(jH, {}) : null
    }

    function jH() {
      const YY = (0, LH.b)();
      return (0, mY.jsxs)(mY.Fragment, {
        children: [(0, mY.jsx)(AH.b, {}), (0, mY.jsxs)(lY.Suspense, {
          fallback: (0, mY.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, mY.jsx)(xQ.d, {})
          }),
          children: [YY && (0, mY.jsx)(PH, {
            leaderboard: (0, mY.jsx)(mH, {})
          }), !YY && (0, mY.jsx)(mH, {})]
        })]
      })
    }
    bY(4518), bY(38478);
    var cH = bY(2001),
      hH = bY(4084),
      wH = bY(4550),
      dH = bY(4564),
      gH = bY(4492),
      zH = bY(1905),
      iH = bY(4688),
      uH = bY(4558),
      OH = bY(4852),
      WH = bY(3172),
      tH = bY(5016),
      EH = bY(3168),
      UH = bY(38482),
      NH = bY(3067),
      IH = bY(5010),
      sH = bY(5020),
      nH = bY(4980),
      MH = bY(38484),
      aH = bY(38538),
      XH = bY(4704),
      TH = bY(38543),
      RH = bY(4460),
      SH = bY(38551),
      JH = bY(38569);
    const kH = {
        kind: "board"
      },
      Yv = {
        display: "none"
      };
    let Qv = !1;
    (0, cY.w)(dH.prefetchBillingOfferings);
    const bv = (0, lY.memo)((function(YY) {
      var QY;
      let {
        show: bY
      } = YY;
      const {
        t: HY
      } = (0, ZY.B)(), {
        userContext: qY
      } = (0, WY.c)(), BY = (0, iY.usePurchasesAllowed)(), VY = qY !== LQ.NULL_USER_CONTEXT, yY = (0, tH.k)(qY, bY), [pY, fY] = (0, ZQ.c)(), {
        page: CY,
        urlMode: oY,
        goTo: FY
      } = (0, EH.f)(), xY = function(YY) {
        return "superRank" === YY.kind ? "superRank" : "pack" === YY.kind ? YY.pack : null
      }(CY), {
        gameState: KY
      } = (0, vY.o)(["gameState"]), eY = null !== (0, HQ.w)((0, lQ.h)()), GY = "landingPage" === KY;
      (0, UH.b)(bY && eY && GY, "pack" === CY.kind), (0, IQ.j)(bY), (0, lY.useEffect)((() => {
        eY && (0, dH.prefetchBillingOfferings)()
      }), [eY]), (0, lY.useEffect)((() => {
        eY && !bY && GY && (0, NH.t)()
      }), [eY, bY, GY]);
      const [AY, LY] = (0, lY.useState)(0), [PY, rY] = (0, lY.useState)(null), [jY, hY] = (0, lY.useState)(null), [wY, dY] = (0, lY.useState)(null), [gY, zY] = (0, lY.useState)(null), [uY, OY] = (0, lY.useState)(0), tY = (0, lY.useRef)(null), EY = (0, lY.useRef)(null), [UY, NY] = (0, lY.useState)(!1), IY = (0, lY.useRef)(null), sY = (0, lY.useRef)(null), nY = (0, lY.useRef)(null), aY = (0, lY.useRef)(!1), XY = (0, cY.D)(), TY = (0, lY.useRef)(0);

      function RY() {
        LY((YY => YY + 1))
      }(0, lY.useEffect)((() => {
        if (bY) {
          if (Qv = !0, (0, cY.l)(), XY && XY.seq !== TY.current) {
            var YY;
            TY.current = XY.seq, "loginResume" !== XY.source && (0, cY.A)();
            const QY = (0, cY.b)(XY);
            oY || FY(QY), zY(null !== (YY = XY.highlight) && void 0 !== YY ? YY : null);
            const bY = "newPlayerDeal" === XY.source || "loginResume" === XY.source && void 0 !== XY.highlight && (0, RH.d)(qY).includes(XY.highlight);
            OY((YY => bY ? YY + 1 : 0)), hY(null), "gift" === XY.mode && XY.giftRecipientName ? yY.choose(XY.giftRecipientName, "prefilled") : yY.clear(), "gift" !== XY.mode || XY.giftRecipientName || RY()
          }
        } else OY(0)
      }), [bY, XY]), (0, cY.B)(bY, XY, (YY => {
        (0, MY.reportAnalyticsClick)({
          id: "store.open",
          value: YY
        })
      }));
      const SY = (0, RH.O)(),
        JY = null !== gY && null === SY && null === (0, RH.f)((0, RH.b)(qY)) && (0, RH.d)(qY).includes(gY);
      (0, lY.useEffect)((() => {
        if (!gY) return;
        const YY = setTimeout((() => {
          zY(null)
        }), JY ? 15e3 : 4e3);
        return () => {
          clearTimeout(YY)
        }
      }), [gY, JY]), (0, lY.useLayoutEffect)((() => {
        if (!bY) return sY.current = null, void(nY.current = null);
        var YY, QY;
        if (xY) return sY.current = xY, void(null === (YY = EY.current) || void 0 === YY || null === (QY = YY.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === QY || QY.focus());
        const lY = tY.current;
        if (lY && sY.current) {
          const YY = nY.current;
          null !== YY && (lY.scrollTop = YY);
          const QY = lY.querySelector(`[data-store-item="${sY.current}"]`);
          if (QY) {
            const bY = QY.getBoundingClientRect(),
              HY = lY.getBoundingClientRect();
            QY.focus({
              preventScroll: null !== YY && bY.bottom > HY.top && bY.top < HY.bottom
            })
          }
          sY.current = null
        }
      }), [xY, bY]), (0, lY.useEffect)((() => {
        hY(null)
      }), [yY.query, xY]), (0, lY.useEffect)((() => {
        if (!wY) return;
        const YY = setTimeout((() => {
          dY(null)
        }), 8e3);
        return () => {
          clearTimeout(YY)
        }
      }), [wY]);
      const kY = qY.superRankInfo,
        YQ = qY.getOwnedCosmeticPacks(),
        QQ = (0, WH.t)(yY.query),
        bQ = (0, WH.e)({
          mode: QQ,
          playerKnown: VY,
          superRankInfo: kY,
          soldTierId: (0, OQ.v)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: YQ,
          packs: cH.q,
          recipient: yY.recipient
        }),
        vQ = qY.isLoggedIn();
      (0, lY.useEffect)((() => {
        if (!vQ || !bY) return;
        const YY = (0, RH.d)(qY),
          QY = (0, cY.A)((QY => !0 !== QY.newPlayerDeal && !YY.includes(QY.item))),
          lY = QY && (0, WH.p)(QY, cH.q);
        QY && lY && ((0, MY.reportAnalyticsClick)({
          id: "store.login_resume",
          value: QY.item
        }), (0, cY.o)(lY))
      }), [vQ, bY]);
      const qQ = bY && "gift" === QQ,
        BQ = (0, lY.useRef)(qQ);
      BQ.current = qQ;
      const VQ = "none" !== yY.recipient.status,
        yQ = (0, lY.useRef)(!1);
      (0, lY.useEffect)((() => {
        qQ ? VQ && !yQ.current && (yQ.current = !0, (0, JH.b)((() => BQ.current))) : yQ.current = !1
      }), [qQ, VQ]);
      const pQ = (0, WH.v)({
        superRankDaysLeft: bQ.superRankDaysLeft,
        openedThisSession: Qv || bY,
        seenNewItems: (0, cY.k)()
      });
      (0, lY.useEffect)((() => {
        (0, cY.x)(pQ)
      }), [pQ]);
      const fQ = "self" === QQ,
        CQ = (0, TH.f)(bY, bY && fQ && "board" === CY.kind);
      if (!bY || !BY) return UY && NY(!1), null;
      const oQ = fY > pY && pY <= 700,
        FQ = !oQ && fY <= 420,
        xQ = "gift" === QQ ? (0, WH.l)(yY.recipient) : null,
        KQ = null !== PY,
        eQ = "gift" === QQ ? {
          name: xQ,
          cosmetics: yY.recipientCosmetics,
          gift: !0
        } : {
          name: VY && qY.getPlayerName() || null,
          cosmetics: qY.getPlayerCosmetics(),
          gift: !1
        };

      function DQ(YY, QY) {
        (0, MY.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${QY?"gift":"self"}:${YY}`
        }), QY && (yY.recordGift(QY.name, YY), GQ(QY))
      }

      function GQ(YY) {
        (0, tH.g)({
          name: YY.name,
          cosmetics: YY.cosmetics
        }), FY(kH), dY((QY => {
          var bY;
          return {
            name: YY.name,
            seq: (null !== (bY = null === QY || void 0 === QY ? void 0 : QY.seq) && void 0 !== bY ? bY : 0) + 1
          }
        }))
      }
      async function AQ(YY) {
        var QY, bY;
        if (aY.current) return;
        hY(null), zY(null);
        const lY = "gift" === QQ ? {
          name: (0, WH.l)(yY.recipient),
          cosmetics: yY.recipientCosmetics
        } : null;
        if (lY && !lY.name) return void RY();
        const HY = "superRank" === YY ? (0, OQ.v)(Date.now()).id : (0, hH.b)(YY),
          vY = (0, cY.g)();
        aY.current = !0;
        const qY = await (0, uH.f)(HY, null !== (QY = null === lY || void 0 === lY ? void 0 : lY.name) && void 0 !== QY ? QY : null, jQ.e, vY);
        if (aY.current = !1, !qY) return;
        rY(YY);
        const BY = await gH.premiumCurrencyWalletStore.purchase(HY, null !== (bY = null === lY || void 0 === lY ? void 0 : lY.name) && void 0 !== bY ? bY : null, qY, vY);
        if (rY(null), BY) return BY === wH.c.rankTierNotSold && (0, IQ.e)(HY), void hY(BY);
        DQ(YY, lY), lY ? (0, OH.j)(qY) : (0, XH.b)(HY)
      }
      const mQ = DY()("Store LegacyStore", {
        StoreGift: "gift" === QQ,
        StorePortrait: oQ,
        StoreCompact: FQ
      });
      let PQ = null;
      if ("pack" === CY.kind) {
        const YY = CY.pack,
          QY = bQ.packs.find((QY => QY.pack === YY)),
          bY = "error" === yY.recipient.status ? yY.recipient.error : null,
          lY = null !== jY && void 0 !== jY ? jY : bY;
        PQ = (0, mY.jsx)("div", {
          ref: EY,
          className: "CosmeticShopContainer LegacyCosmeticShopContainer",
          children: (0, mY.jsx)(iH.b, {
            pack: YY,
            onBack: () => {
              FY(kH)
            },
            onPurchased: () => {
              DQ(YY, null)
            },
            giftCta: QY && (0, mY.jsx)(nH.i, {
              state: "gift" === QQ ? QY.state : "needsRecipient",
              item: YY,
              price: (rQ = YY, "superRank" === rQ ? (0, OQ.v)(Date.now()).price : (0, hH.e)(rQ)),
              busy: KQ,
              onAct: () => {
                AQ(YY)
              },
              onNeedRecipient: () => {
                IY.current ? IY.current.focus() : (FY(kH), RY())
              },
              highlight: gY === YY
            }),
            giftNote: lY && HY(lY),
            recipientInput: (0, mY.jsx)(sH.d, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: HY("socialBar:enterPlayerName"),
              giftRecipient: yY,
              inputRef: IY,
              text: yY.query
            }),
            onBuyForYourself: yY.clear,
            ownedPacks: YQ,
            startAsGift: "gift" === QQ,
            highlightCta: gY === YY
          }, YY)
        })
      }
      var rQ;
      "superRank" === CY.kind && null !== bQ.superRank && (PQ = (0, mY.jsx)("div", {
        ref: EY,
        className: DY()(mQ, "StoreDetailView"),
        children: (0, mY.jsx)(aH.d, {
          state: bQ.superRank.state,
          daysLeft: bQ.superRankDaysLeft,
          wearer: eQ,
          mode: QQ,
          giftName: xQ,
          busy: KQ,
          highlight: "superRank" === gY,
          purchaseError: jY,
          onBack: () => {
            FY(kH)
          },
          onChooseRecipient: () => {
            FY(kH), RY()
          },
          onAct: () => {
            AQ("superRank")
          }
        })
      }));
      const cQ = null === PQ;
      return cQ && !UY && NY(!0), cQ || UY ? (0, mY.jsxs)(mY.Fragment, {
        children: [PQ, (0, mY.jsxs)("div", {
          ref: tY,
          className: mQ,
          style: cQ ? void 0 : Yv,
          onScroll: YY => {
            cQ && (nY.current = YY.currentTarget.scrollTop)
          },
          children: [(0, mY.jsx)("div", {
            className: "StoreTopRow",
            children: (0, mY.jsx)(IH.d, {
              selfName: VY ? qY.getPlayerName() : "",
              giftRecipient: yY,
              suggestionsVersion: null !== (QY = null === wY || void 0 === wY ? void 0 : wY.seq) && void 0 !== QY ? QY : 0,
              pulseSignal: cQ ? AY : 0,
              disabled: KQ || !VY
            })
          }), wY && (0, mY.jsxs)(XQ.c, {
            level: 3,
            className: "StoreNotice StoreNoticeGiftSent",
            onClick: () => {
              dY(null)
            },
            children: [(0, mY.jsx)(zH.c, {
              showSignal: wY.seq
            }), WH.c, " ", HY("store:giftSent", {
              name: wY.name
            })]
          }, wY.seq), !wY && jY && (0, mY.jsx)("div", {
            className: "StoreNotice StoreNoticeError",
            children: HY(jY)
          }), fQ && CQ.claimFailed, (0, mY.jsx)(MH.e, {
            layout: bQ,
            hidden: !cQ,
            mountAtOnce: null !== sY.current,
            bundleGift: "gift" === QQ ? {
              recipientName: xQ,
              lookingUp: "pending" === yY.recipient.status,
              busy: KQ,
              onNeedRecipient: RY,
              onSent: YY => {
                (0, MY.reportAnalyticsClick)({
                  id: "store.purchase_done",
                  value: "gift:superGems"
                }), GQ({
                  name: YY,
                  cosmetics: yY.recipientCosmetics
                })
              }
            } : null,
            superRankTotalDays: (0, WH.z)(kY),
            busy: KQ,
            highlightItem: gY,
            onOpen: function(YY) {
              (0, MY.reportAnalyticsClick)({
                id: "store.item_open",
                value: YY
              }), FY((0, cY.d)(YY))
            },
            onAct: AQ,
            onNeedRecipient: RY,
            dailyDropTile: fQ && CQ.tile,
            rankWearer: eQ,
            portrait: oQ,
            dealBanner: "self" === QQ && null !== SY && (0, mY.jsx)(SH.c, {
              view: SY,
              highlight: gY,
              scrollSignal: uY,
              onScrolledIntoView: () => {
                OY(0)
              }
            })
          }), CQ.reveal]
        })]
      }) : PQ
    }));
    var lv = bY(38546);

    function Hv(YY) {
      let {
        show: QY
      } = YY;
      const bY = (0, TH.f)(QY, QY);
      return (0, cY.B)(QY && bY.shown, (0, cY.D)(), (YY => {
        (0, SY.s)("daily_drop.store_only_open", YY)
      })), QY && bY.shown ? (0, mY.jsxs)("div", {
        className: "Store LegacyStore StoreDailyDropOnly",
        children: [bY.claimFailed, bY.tile && (0, mY.jsxs)("div", {
          className: "StoreDailyDropOnlyTile",
          children: [bY.tile, (0, mY.jsx)(lv.c, {})]
        }), bY.reveal]
      }) : null
    }
    var vv = bY(2107),
      qv = bY(1792),
      Bv = bY(5114),
      Vv = bY(5260),
      yv = bY(5119),
      pv = bY(5292),
      Zv = bY(5275),
      fv = bY(5314),
      Cv = bY(5141),
      ov = bY(5267),
      Fv = bY(5363);

    function xv() {
      const {
        t: YY
      } = (0, ZY.B)(), {
        state: QY
      } = (0, Cv.m)(), bY = (0, fv.m)("loaded" === QY.status ? QY.recentPlayers : []), lY = (0, fv.q)(), HY = "loaded" === QY.status && 0 === bY.length;
      return (0, mY.jsxs)(Fv.c, {
        className: DY()("SocialMenuBox SocialMenuRecentPlayers", {
          SocialMenuBoxEmpty: HY
        }),
        children: [(0, mY.jsx)(Zv.e, {
          label: YY("recentPlayers:title"),
          meta: "loaded" === QY.status ? bY.length : void 0
        }), "loading" === QY.status && (0, mY.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, mY.jsx)(xQ.d, {})
        }), "error" === QY.status && (0, mY.jsx)("div", {
          className: "SocialMenuEmpty",
          children: YY("recentPlayers:loadFailed")
        }), HY && (0, mY.jsx)("div", {
          className: "SocialMenuEmpty",
          children: YY("recentPlayers:empty")
        }), bY.length > 0 && (0, mY.jsx)("div", {
          className: "PlayerRows",
          children: (0, mY.jsx)(ov.b, {
            lazyLoadedClassName: "SocialMenuRecentPlayersLazy",
            observerUpdateDeps: [bY],
            children: bY.map(((YY, QY) => (0, mY.jsx)(fv.g, {
              recentPlayer: YY,
              now: lY,
              zIndex: bY.length - QY,
              source: "recently_played"
            }, YY.preview.name)))
          })
        })]
      })
    }
    var Kv = bY(4101),
      ev = bY(2919),
      Dv = bY(3002),
      Gv = bY(2603),
      Av = bY(5240),
      Lv = bY(5237),
      mv = bY(3043),
      Pv = bY(1305),
      rv = bY(1200);

    function jv(YY) {
      let {
        friends: QY,
        loading: bY,
        followsLeader: lY,
        showHiddenLocationWarning: HY
      } = YY;
      const {
        t: vY
      } = (0, ZY.B)(), {
        userContext: qY
      } = (0, WY.c)();
      return (0, mY.jsxs)(Fv.c, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [HY && (0, mY.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, mY.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, mY.jsx)(GY.e, {
              name: "info-circle"
            })
          }), (0, mY.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: vY("socialBar:locationIsHidden")
          })]
        }), (0, mY.jsx)(Zv.e, {
          label: (0, mY.jsxs)(mY.Fragment, {
            children: [(0, mY.jsx)(GY.e, {
              name: Gv.e
            }), " ", vY("socialBar:friends")]
          }),
          meta: (0, mY.jsxs)(mY.Fragment, {
            children: [QY.length, QY.length >= (0, TQ.d)(qY.getPlayerRanks()) && (0, mY.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: vY("socialBar:limitReached")
            })]
          })
        }), bY && (0, mY.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, mY.jsx)(xQ.d, {})
        }), !bY && 0 === QY.length && (0, mY.jsx)("div", {
          className: "SocialMenuEmpty",
          children: vY("socialBar:noFriends")
        }), !bY && QY.length > 0 && (0, mY.jsx)("div", {
          className: "PlayerRows",
          children: (0, mY.jsx)(ov.b, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [QY],
            children: QY.map(((YY, bY) => (0, mY.jsx)(yv.e, {
              playerSocialPreview: YY,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: YY => {
                vv.b.removeFriendFromState(YY)
              },
              zIndex: QY.length - bY,
              children: (0, mY.jsx)(yv.b, {
                friend: YY,
                followsLeader: lY,
                analyticsSurface: "social_menu"
              })
            }, `${YY.name}_${YY.isError}`)))
          })
        })]
      })
    }

    function cv(YY) {
      let {
        show: QY
      } = YY;
      return QY ? (0, mY.jsx)(hv, {}) : null
    }

    function hv() {
      const {
        t: YY
      } = (0, ZY.B)(), {
        followsLeader: QY,
        partyInformation: bY
      } = (0, tY.k)(), {
        loading: HY,
        friends: BY,
        requests: VY,
        invites: yY,
        sameNetwork: pY
      } = (0, vv.k)(), {
        hideSocialLocationFrom: fY
      } = (0, vY.o)(["hideSocialLocationFrom"]), CY = Pv.i && (0, TQ.k)(fY), [oY, FY] = (0, lY.useState)(mv.i);
      (0, lY.useEffect)((() => {
        (0, mv.b)()
      }), []);
      const xY = VY.map((YY => YY.name)),
        {
          state: KY,
          recentRequesters: eY
        } = (0, Cv.m)(),
        AY = new Map([...("loaded" === KY.status ? KY.recentPlayers : []).map((YY => [YY.preview.name, YY])), ...eY.map((YY => [YY.name, YY]))]),
        PY = (0, rv.e)("(min-width: 600px) and (orientation: landscape)") && (0, LY.m)() && !(0, NY.c)(),
        rY = (0, mY.jsxs)(mY.Fragment, {
          children: [(0, mY.jsxs)(Fv.c, {
            className: "SocialMenuBox SocialMenuParty",
            children: [(0, mY.jsx)(Zv.e, {
              label: YY("socialBar:party")
            }), (0, mY.jsx)(Bv.b, {}), !(0, NY.c)() && (0, mY.jsx)(Vv.c, {
              title: YY("socialBar:inviteFriendsToParty"),
              players: (0, Vv.i)(BY, bY),
              areFriends: !0,
              surface: "party_box",
              shownBeforeMore: 3
            })]
          }), Pv.i && !HY && pY.length > 0 && (0, mY.jsxs)(Fv.c, {
            className: "SocialMenuBox SocialMenuSameNetwork",
            children: [(0, mY.jsx)(Zv.e, {
              label: (0, mY.jsxs)(mY.Fragment, {
                children: [(0, mY.jsx)(GY.e, {
                  name: "wifi"
                }), " ", YY("socialBar:sameNetwork")]
              }),
              meta: pY.length
            }), (0, mY.jsx)(pv.c, {
              players: pY,
              friends: BY,
              followsLeader: QY
            })]
          })]
        }),
        jY = (0, mY.jsx)(jv, {
          friends: BY,
          loading: HY,
          followsLeader: QY,
          showHiddenLocationWarning: CY
        });
      return (0, mY.jsx)("div", {
        className: "SocialMenu",
        children: (0, mY.jsxs)("div", {
          className: DY()("SocialMenuInner", {
            SocialMenuFriendsOwnColumn: PY
          }),
          children: [PY && (0, mY.jsx)("div", {
            className: "SocialMenuColumn",
            children: jY
          }), (0, mY.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [PY && rY, (0, mY.jsxs)(Fv.c, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, mY.jsx)(Zv.e, {
                label: YY("socialBar:addFriend")
              }), (0, mY.jsx)(Lv.e, {
                analyticsValue: "social_menu"
              }), (0, mY.jsx)(Av.e, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), yY.length > 0 && (0, mY.jsxs)(Fv.c, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, mY.jsx)(Zv.e, {
                label: YY("socialBar:invites"),
                meta: yY.length
              }), yY.map((QY => (0, mY.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, mY.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, mY.jsx)(Kv.c, {
                    invite: QY
                  })
                }), (0, mY.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, mY.jsx)(Kv.f, {
                    invite: QY
                  })
                }), (0, mY.jsx)(qY.n, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, ev.i)(QY)
                  },
                  analyticsClick: (0, ev.k)(QY, !0, "social_menu"),
                  children: "playRequest" === QY.destination.kind ? YY("general:accept") : YY("general:join")
                }), (0, mY.jsx)(qv.g, {
                  tooltipInner: (0, mY.jsx)(mY.Fragment, {
                    children: YY("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, mY.jsx)(qY.g, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === oY || void 0 === oY ? void 0 : oY.kind) && oY.inviteId === QY.id,
                    onClick: () => {
                      vv.b.declineInvite(QY.id)
                    },
                    analyticsClick: (0, ev.k)(QY, !1, "social_menu"),
                    children: (0, mY.jsx)(GY.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, QY.id)))]
            }), (0, mY.jsxs)(Fv.c, {
              className: DY()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !HY && 0 === VY.length
              }),
              children: [(0, mY.jsx)(Zv.e, {
                label: (0, mY.jsxs)(mY.Fragment, {
                  children: [(0, mY.jsx)(GY.e, {
                    name: Gv.g
                  }), " ", YY("socialBar:requests")]
                }),
                meta: (0, mY.jsxs)(mY.Fragment, {
                  children: [VY.length, VY.length === TQ.q && (0, mY.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: YY("socialBar:limitReached")
                  })]
                })
              }), HY && (0, mY.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, mY.jsx)(xQ.d, {})
              }), !HY && 0 === VY.length && (0, mY.jsx)("div", {
                className: "SocialMenuEmpty",
                children: YY("socialBar:noFriendRequests")
              }), !HY && VY.length > 0 && (0, mY.jsx)("div", {
                className: "PlayerRows",
                children: (0, mY.jsx)(ov.b, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [VY],
                  children: VY.map(((QY, bY) => {
                    const lY = AY.get(QY.name);
                    return (0, mY.jsxs)(yv.e, {
                      playerSocialPreview: QY,
                      zIndex: VY.length - bY,
                      padDefaultFocus: (0, mv.f)(oY, QY.name, bY),
                      status: lY && (0, mY.jsx)(fv.d, {
                        gameNameWithVariation: lY.gameNameWithVariation,
                        isPrivateLobby: lY.isPrivateLobby
                      }),
                      children: [(0, mY.jsx)(qv.g, {
                        tooltipInner: (0, mY.jsx)(mY.Fragment, {
                          children: YY("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, mY.jsx)(qY.e, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            FY((0, mv.e)(xY, bY)), (0, Dv.g)(QY.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, mY.jsx)(GY.e, {
                            name: "check"
                          })
                        })
                      }), (0, mY.jsx)(qv.g, {
                        tooltipInner: (0, mY.jsx)(mY.Fragment, {
                          children: YY("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, mY.jsx)(qY.g, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            FY((0, mv.e)(xY, bY)), (0, Dv.g)(QY.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, mY.jsx)(GY.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${QY.name}_${QY.isError}`)
                  }))
                })
              })]
            }), (0, mY.jsx)(xv, {})]
          }), !PY && (0, mY.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [rY, jY]
          })]
        })
      })
    }
    var wv = bY(4944),
      dv = bY(3047),
      gv = bY(5068),
      zv = bY(38576),
      iv = bY(38588),
      uv = bY(1233),
      Ov = bY(4911),
      Wv = bY(38583);

    function tv(YY) {
      let {
        view: QY,
        claiming: bY,
        tabs: lY
      } = YY;
      const {
        t: HY
      } = (0, ZY.B)(), {
        userContext: vY
      } = (0, WY.c)(), {
        config: qY,
        state: BY,
        tier: VY,
        xpIntoTier: yY,
        xpForNextTier: pY,
        placeholder: fY
      } = QY, CY = Date.now(), oY = (0, gv.k)(QY, CY), FY = VY >= qY.tierCount, xY = !fY && oY && !FY && pY > 0, KY = pY > 0 && !FY ? Math.min(100, yY / pY * 100) : 100, eY = (0, gv.h)(QY, CY);
      return (0, mY.jsxs)("header", {
        className: DY()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== lY
        }),
        children: [(0, mY.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, mY.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, mY.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: HY("seasonPass:titleSeason", {
                season: (0, aY.E)(HY, BY.seasonId)
              })
            }), (0, mY.jsx)(qv.d, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, mY.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, mY.jsx)("li", {
                  children: HY("seasonPass:infoEarnXp", {
                    xp: iv.b
                  })
                }), (0, mY.jsx)("li", {
                  children: HY("seasonPass:infoTiers", {
                    xp: qY.xpPerTier,
                    tiers: qY.tierCount
                  })
                }), (0, mY.jsx)("li", {
                  children: HY("seasonPass:infoTracks")
                }), (0, mY.jsx)("li", {
                  children: HY("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, mY.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, mY.jsx)(GY.e, {
              name: "hourglass"
            }), " ", oY ? HY("seasonPass:endsIn", {
              time: (0, Ov.d)((QY.endsAtMs - CY) / 6e4)
            }) : (0, aY.c)(QY.claimEndsAtMs, HY, CY)]
          })]
        }), (0, mY.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, mY.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, mY.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: HY("seasonPass:tier"),
              "aria-label": fY ? void 0 : `${HY("seasonPass:tier")} ${VY}`,
              children: !fY && VY
            }), (0, mY.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": fY ? void 0 : Math.round(KY),
              "aria-busy": fY,
              children: [(0, mY.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${KY}%`
                }
              }), (0, mY.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!fY && FY && HY("seasonPass:passComplete"), xY && HY("seasonPass:xpProgress", {
                  xp: yY,
                  xpForNextTier: pY
                })]
              })]
            }), xY && (0, mY.jsxs)(mY.Fragment, {
              children: [(0, mY.jsx)(GY.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, mY.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: VY + 1
              })]
            })]
          }), (0, mY.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [oY && !FY && eY && (0, mY.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, mY.jsx)(GY.e, {
                name: "angles-up"
              }), " ", HY("seasonPass:xpBoostActive", {
                multiplier: eY.multiplier,
                time: (0, Ov.d)(Math.ceil((eY.endsAtMs - CY) / 6e4))
              })]
            }), oY && !FY && !eY && (0, mY.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: HY("seasonPass:playToEarn")
            }), vY.type === uv.b.ANONYMOUS && (0, mY.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: HY("seasonPass:logInToKeep")
            })]
          })]
        }), (0, mY.jsx)(Wv.b, {
          count: QY.claimable.length,
          claiming: bY
        }), null !== lY && (0, mY.jsx)(lH.e, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: HY("seasonPass:title"),
          options: [{
            value: "pass",
            label: HY("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${HY("seasonPass:giftingTab")}`
          }],
          value: lY.value,
          onChange: lY.onChange,
          padTabs: "2"
        })]
      })
    }
    var Ev = bY(4960),
      Uv = bY(4823),
      Nv = bY(38596),
      Iv = bY(38612),
      sv = bY(4120),
      nv = bY(38608);

    function Mv(YY) {
      let {
        view: QY
      } = YY;
      const {
        t: bY,
        selectedLanguage: HY
      } = (0, ZY.B)(), {
        config: vY,
        state: BY
      } = QY, VY = vY.tierCount, yY = (0, gv.k)(QY) ? (0, wv.h)(vY, BY.xp, VY) : null, [pY, fY] = (0, lY.useState)(null), CY = (0, lY.useRef)(!0);
      if ((0, lY.useEffect)((() => (CY.current = !0, () => {
          CY.current = !1
        })), []), null === yY && null === pY) return null;
      return (0, mY.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, mY.jsx)(qv.g, {
          tooltipInner: (0, mY.jsx)("div", {
            className: "CircleInfoTooltip",
            children: bY(BY.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, mY.jsx)(qY.n, {
            loading: null !== pY,
            onClick: () => {
              null !== yY && null === pY && (async YY => {
                const QY = (0, wv.g)(vY, {
                  tier: VY,
                  track: BY.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, nv.c)(bY, HY.code, QY, VY, YY)) return;
                fY(YY);
                const lY = await (0, nv.f)(VY, YY);
                CY.current && fY(null), null !== lY && bH.j.showMessage({
                  translationKey: lY
                })
              })(yY)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${VY}:${yY}`
            },
            children: (0, mY.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [bY("seasonPass:unlockAll"), (0, mY.jsx)("span", {
                children: "\xb7"
              }), (0, mY.jsx)(sv.c, {
                amount: null !== yY && void 0 !== yY ? yY : pY
              })]
            })
          })
        })
      })
    }
    var av = bY(38620),
      Xv = bY(1921),
      Tv = bY(6856),
      Rv = bY(38624),
      Sv = bY(38631);

    function Jv(YY) {
      var QY, bY;
      let {
        view: HY,
        claimingKeys: vY,
        hyperWaitingCount: qY,
        onClaim: BY,
        hidden: VY = !1
      } = YY;
      const {
        t: yY
      } = (0, ZY.B)(), pY = (0, lY.useRef)(null), fY = (0, lY.useRef)(null);
      (0, Xv.d)(fY);
      const {
        config: CY,
        tier: oY,
        xpIntoTier: FY,
        xpForNextTier: xY,
        state: KY
      } = HY, eY = (0, WY.c)().userContext.getOwnedCosmeticPacks(), GY = (0, gv.k)(HY), AY = (0, Iv.j)(KY.hasHyperRank, GY), LY = (0, lY.useRef)(!1);
      (0, lY.useLayoutEffect)((() => {
        HY.placeholder || (LY.current = !1)
      }), [HY.placeholder]);
      const PY = null !== (QY = null === (bY = HY.claimable[0]) || void 0 === bY ? void 0 : bY.tier) && void 0 !== QY ? QY : Math.min(oY + 1, CY.tierCount),
        {
          drawn: rY,
          allDrawn: jY,
          show: cY,
          showAll: hY
        } = (0, Tv.l)(CY.tierCount, kv, VY),
        wY = (0, lY.useRef)(null);
      (0, lY.useLayoutEffect)((() => {
        const YY = pY.current;
        if (!LY.current) {
          const QY = YY.querySelector(`[data-tier="${PY}"]`).getBoundingClientRect(),
            bY = YY.getBoundingClientRect();
          YY.scrollLeft += QY.left - bY.left - .3 * YY.clientWidth, YY.scrollTop += QY.top - bY.top - .3 * YY.clientHeight, wY.current = {
            left: YY.scrollLeft,
            top: YY.scrollTop
          }
        }
        jY || cY((0, Tv.e)(YY, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [PY, HY.placeholder]), (0, lY.useLayoutEffect)((() => {
        if (jY) return;
        const YY = pY.current;
        return (0, Tv.h)(YY, (() => {
          cY((0, Tv.e)(YY, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [jY, cY]), (0, lY.useEffect)((() => {
        const YY = pY.current;

        function QY(QY) {
          LY.current = !0, Math.abs(QY.deltaY) <= Math.abs(QY.deltaX) || YY.scrollWidth <= YY.clientWidth || (QY.preventDefault(), YY.scrollLeft += QY.deltaY)
        }
        return YY.addEventListener("wheel", QY, {
          passive: !1
        }), () => {
          YY.removeEventListener("wheel", QY)
        }
      }), []);
      const dY = xY > 0 ? FY / xY : 1;
      return (0, mY.jsxs)("div", {
        className: DY()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !KY.hasHyperRank
        }),
        style: VY ? Rv.e : void 0,
        children: [(0, mY.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, mY.jsxs)("div", {
            className: DY()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !KY.hasHyperRank || AY
            }),
            ref: fY,
            children: [(0, mY.jsx)(Uv.c, {
              track: "hyper",
              name: yY("seasonPass:hyperTrack"),
              locked: !KY.hasHyperRank
            }), (0, mY.jsx)(Iv.c, {
              waitingCount: qY,
              hasHyperRank: KY.hasHyperRank,
              accruing: GY
            })]
          }), (0, mY.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, mY.jsx)(Uv.c, {
              track: "free",
              name: yY("seasonPass:freeTrack")
            })
          })]
        }), (0, mY.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: pY,
          onPointerDown: () => {
            LY.current = !0
          },
          onScroll: YY => {
            const QY = wY.current,
              {
                scrollLeft: bY,
                scrollTop: lY
              } = YY.currentTarget;
            jY || (null === QY || void 0 === QY ? void 0 : QY.left) === bY && QY.top === lY || hY()
          },
          children: (0, mY.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [CY.tiers.map((YY => {
              const QY = YY.tier,
                bY = function(YY, QY, bY) {
                  if (YY <= QY) return "reached";
                  return bY && YY === QY + 1 ? "earning" : "locked"
                }(QY, oY, GY),
                lY = "earning" === bY,
                qY = QY === CY.tierCount,
                VY = (0, Sv.b)(QY, oY, CY.tierCount, GY, dY);
              return (0, mY.jsx)(Yq, {
                tierRewards: YY,
                final: qY,
                drawTiles: qY || QY >= rY.from && QY <= rY.to,
                nodeState: bY,
                roadFillLeft: VY.left,
                roadFillRight: VY.right,
                progress: lY ? dY : 0,
                freeState: HY.tileState({
                  tier: QY,
                  track: "free"
                }),
                hyperState: HY.tileState({
                  tier: QY,
                  track: "hyper"
                }),
                freeClaiming: vY.has((0, gv.p)({
                  tier: QY,
                  track: "free"
                })),
                hyperClaiming: vY.has((0, gv.p)({
                  tier: QY,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, aY.h)(CY, {
                  tier: QY,
                  track: "free"
                }, eY),
                hyperOwnedSuperGems: (0, aY.h)(CY, {
                  tier: QY,
                  track: "hyper"
                }, eY),
                hasHyperRank: KY.hasHyperRank,
                onClaim: BY
              }, QY)
            })), !HY.placeholder && (0, mY.jsx)(Mv, {
              view: HY
            })]
          })
        })]
      })
    }
    const kv = 2;
    const Yq = (0, lY.memo)((function(YY) {
      let {
        tierRewards: QY,
        final: bY,
        drawTiles: lY,
        nodeState: HY,
        roadFillLeft: vY,
        roadFillRight: qY,
        progress: BY,
        freeState: VY,
        hyperState: yY,
        freeClaiming: pY,
        hyperClaiming: ZY,
        freeOwnedSuperGems: fY,
        hyperOwnedSuperGems: CY,
        hasHyperRank: oY,
        onClaim: FY
      } = YY;
      const {
        tier: xY
      } = QY;
      return (0, mY.jsxs)("div", {
        className: DY()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: bY
        }),
        "data-tier": xY,
        children: [(0, mY.jsx)(lq, {
          tier: xY,
          track: "hyper",
          reward: lY ? QY.hyper : null,
          tileState: yY,
          claiming: ZY,
          ownedSuperGems: CY,
          hyperMark: bq(oY, yY),
          final: bY,
          onClaim: FY
        }), (0, mY.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, mY.jsx)(Qq, {
            side: "left",
            fill: vY
          }), (0, mY.jsx)(Qq, {
            side: "right",
            fill: qY
          }), (0, mY.jsx)(av.c, {
            tier: xY,
            state: HY,
            progress: BY
          })]
        }), (0, mY.jsx)(lq, {
          tier: xY,
          track: "free",
          reward: lY ? QY.free : null,
          tileState: VY,
          claiming: pY,
          ownedSuperGems: fY,
          hyperMark: null,
          final: bY,
          onClaim: FY
        })]
      })
    }));

    function Qq(YY) {
      let {
        side: QY,
        fill: bY
      } = YY;
      return (0, mY.jsx)("span", {
        className: DY()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === QY,
          SeasonPassTrackRoadRight: "right" === QY,
          SeasonPassTrackRoadFilled: bY >= 1
        }),
        children: bY > 0 && bY < 1 && (0, mY.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": bY
          }
        })
      })
    }

    function bq(YY, QY) {
      return YY ? null : "claimed" === QY ? "bolt" : "padlock"
    }

    function lq(YY) {
      let {
        tier: QY,
        track: bY,
        reward: lY,
        tileState: HY,
        claiming: vY,
        ownedSuperGems: qY,
        hyperMark: BY,
        final: VY,
        onClaim: yY
      } = YY;
      const {
        t: pY
      } = (0, ZY.B)();
      return lY ? (0, mY.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${bY}`,
        children: (0, mY.jsx)(Ev.e, {
          reward: lY,
          tileState: HY,
          track: bY,
          size: "large",
          onClaim: () => {
            yY({
              tier: QY,
              track: bY
            })
          },
          claiming: vY,
          hyperMark: BY,
          ownedSuperGems: qY,
          onPreview: () => {
            (0, Nv.k)(lY, {
              tier: QY,
              track: bY
            })
          },
          children: VY && (0, mY.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: pY("seasonPass:finalReward")
          })
        })
      }) : (0, mY.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${bY}`
      })
    }
    var Hq = bY(5083),
      vq = bY(38640),
      qq = bY(38652);

    function Bq(YY) {
      let {
        show: QY
      } = YY;
      const {
        keys: bY,
        shownKey: lY
      } = (0, Rv.f)(QY);
      return (0, mY.jsx)(mY.Fragment, {
        children: bY.map((YY => (0, mY.jsx)(Vq, {
          show: YY === lY
        }, YY)))
      })
    }

    function Vq(YY) {
      let {
        show: QY
      } = YY;
      const {
        t: bY
      } = (0, ZY.B)(), HY = (0, bQ.f)();
      (0, lY.useEffect)((() => QY ? Nv.f : void 0), [QY]);
      const [vY, qY] = (0, dv.i)((YY => {
        (0, MY.reportAnalyticsClick)({
          id: "season_pass.open",
          value: YY
        })
      })), {
        userContext: BY
      } = (0, WY.c)(), VY = "loaded" === HY.status ? HY.view : "noSeason" === HY.status ? null : (0, zv.d)(BY.getPlayerRanks().includes("hyper"));
      return (0, mY.jsxs)("div", {
        className: "SeasonPassScreen",
        style: QY ? void 0 : Rv.e,
        children: [null === VY && "loading" === HY.status && (0, mY.jsx)(xQ.d, {}), null === VY && "error" === HY.status && (0, mY.jsx)(yq, {}), "noSeason" === HY.status && (0, mY.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, mY.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, aY.g)(bY)
          })
        }), null !== VY && (0, mY.jsx)(Zq, {
          show: QY,
          view: VY,
          claimingKeys: "loaded" === HY.status ? HY.claimingKeys : pq,
          loadFailed: "error" === HY.status,
          tab: vY,
          onTabChange: qY
        })]
      })
    }

    function yq() {
      const {
        t: YY
      } = (0, ZY.B)();
      return (0, mY.jsx)(qq.e, {
        message: YY("seasonPass:errorLoad"),
        onRetry: () => {
          bQ.d.retry()
        }
      })
    }
    const pq = new Set;

    function Zq(YY) {
      let {
        show: QY,
        view: bY,
        claimingKeys: HY,
        loadFailed: vY,
        tab: qY,
        onTabChange: BY
      } = YY;
      const VY = bY.config.gifting,
        yY = null !== VY && "gifting" === qY,
        pY = bY.config.tiers.filter((YY => "needsHyper" === bY.tileState({
          tier: YY.tier,
          track: "hyper"
        }))).length,
        ZY = HY.size > 0,
        fY = (0, Hq.x)(),
        CY = (0, lY.useRef)({
          view: bY,
          itemsEnabled: fY
        });
      CY.current = {
        view: bY,
        itemsEnabled: fY
      };
      const oY = (0, lY.useCallback)((YY => {
          const {
            view: QY,
            itemsEnabled: bY
          } = CY.current, lY = (0, wv.g)(QY.config, YY);
          null !== lY && (0, gv.m)(lY, QY, bY) ? (0, Nv.k)(lY, YY) : function(YY) {
            bQ.d.claim(YY).catch((YY => {
              console.error("Failed to claim season pass reward", YY)
            }))
          }(YY)
        }), []),
        {
          keys: FY,
          shownKey: xY
        } = (0, Rv.f)(!yY && !vY);
      return (0, mY.jsxs)("div", {
        className: DY()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: yY,
          SeasonPassScreenPlaceholder: bY.placeholder
        }),
        children: [(0, mY.jsx)(tv, {
          view: bY,
          claiming: ZY,
          tabs: null !== VY ? {
            value: qY,
            onChange: BY
          } : null
        }), yY && (0, mY.jsx)(vq.b, {
          seasonId: bY.state.seasonId,
          config: VY,
          accruing: (0, gv.k)(bY)
        }, bY.state.seasonId), !yY && vY && (0, mY.jsx)(yq, {}), FY.map((YY => {
          const vY = !QY || YY !== xY;
          return (0, mY.jsxs)(lY.Fragment, {
            children: [(0, mY.jsx)(Jv, {
              view: bY,
              claimingKeys: HY,
              hyperWaitingCount: pY,
              onClaim: oY,
              hidden: vY
            }), (0, mY.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: vY ? Rv.e : void 0,
              children: [(0, mY.jsx)(Wv.b, {
                count: bY.claimable.length,
                claiming: ZY
              }), (0, mY.jsx)(Iv.c, {
                waitingCount: pY,
                hasHyperRank: bY.state.hasHyperRank,
                accruing: (0, gv.k)(bY)
              })]
            })]
          }, YY)
        }))]
      })
    }
    const fq = () => Promise.all([bY.e(303), bY.e(334), bY.e(302), bY.e(314), bY.e(337), bY.e(345), bY.e(338)]).then((() => bY(44822))),
      Cq = (0, QQ.c)() ? {
        Label: (0, lY.lazy)((() => fq().then((YY => ({
          default: YY.LegacyAchievementsTabLabel
        }))))),
        Shown: (0, lY.lazy)((() => fq().then((YY => ({
          default: YY.LegacyAchievementsTabShown
        }))))),
        Body: (0, lY.lazy)(fq)
      } : null,
      oq = YY => {
        let {
          action: QY,
          padAction: bY
        } = YY;
        const {
          isTouchScreen: lY
        } = (0, vY.o)(["isTouchScreen"]), HY = (0, dY.y)();
        return lY && !HY ? null : (0, mY.jsx)(wY.b, {
          className: "EverythingMenuTabKey",
          noaAction: QY,
          padHidesKey: !0,
          padMenuShortcut: bY
        })
      },
      Fq = (0, lY.memo)((function() {
        const {
          t: YY
        } = (0, ZY.B)(), {
          gameState: QY,
          crosshairGameView: bY,
          everythingMenuOverLoadingScreen: eY
        } = (0, vY.o)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen"]), GY = (0, HQ.w)((0, lQ.h)()), {
          userContext: AY
        } = (0, WY.c)(), LY = (0, bQ.g)(), PY = (0, iY.usePurchasesAllowed)(), wY = (0, cY.E)(), {
          view: dY
        } = (0, SY.x)(), tY = "dot" === wY || null === wY && "ready" === (null === dY || void 0 === dY ? void 0 : dY.kind), EY = (YY, QY) => (0, mY.jsx)(oq, {
          action: YY,
          padAction: QY
        }), [UY, NY] = (0, lY.useState)(null), [IY, QQ] = (0, lY.useState)(null), qQ = (0, lY.useRef)(null), BQ = (0, lY.useRef)(null);
        (0, lY.useEffect)((() => {
          var YY;
          const QY = null === (YY = BQ.current) || void 0 === YY ? void 0 : YY.querySelector(".EverythingMenuTabActive");
          null === QY || void 0 === QY || QY.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [GY]);
        const VQ = {
            ..."inGame" === QY ? {} : (0, qY.fb)({
              focusOnClick: !1
            }),
            ...BY.h
          },
          yQ = YY => {
            const QY = (0, VY.i)((QY => {
              (0, qY.cb)(QY.currentTarget), lQ.c.openPage(YY)
            }), "pointerup");
            return {
              ...VQ,
              onPointerDown: YY => {
                VQ.onPointerDown(YY), QY.onPointerDown(YY)
              },
              onPointerUp: YY => {
                VQ.onPointerUp(YY), QY.onPointerUp(YY)
              },
              onClick: QY.onClick
            }
          },
          pQ = Cq && (0, mY.jsx)("div", {
            ...yQ(FY.w),
            "data-pad-tab": !0,
            "data-pad-selected": GY === FY.w ? "true" : void 0,
            className: DY()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: GY === FY.w
            }),
            children: (0, mY.jsx)(lY.Suspense, {
              fallback: null,
              children: (0, mY.jsx)(Cq.Label, {})
            })
          }),
          ZQ = null !== GY;
        (0, lY.useEffect)((() => {
          GY === FY.n.CUSTOMISATION ? (0, MY.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, RY.e)()
          }) : null === GY && vY.d.get("everythingMenuOverLoadingScreen") && vY.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [GY]);
        const fQ = GY !== FY.n.COSMETIC_SHOP && !bY,
          CQ = GY === FY.n.SHOP;
        async function oQ() {
          await async function() {
            if (!UY) return;
            await UY(), NY(null)
          }(), lQ.c.close()
        }
        const FQ = (0, lY.useRef)(null),
          xQ = (0, lY.useCallback)((() => null !== FQ.current && (0, zY.i)(FQ.current)), []);

        function KQ() {
          lQ.c.back()
        }(0, lY.useEffect)((() => lQ.c.registerStepBack((() => !!xQ() || !!UY && (oQ(), !0)))), [xQ, UY]);
        const eQ = (0, lY.useMemo)((() => "inGame" === QY ? {
            text: YY("settingsMenu:exitGame"),
            onClick: () => {
              (0, gY.e)()
            }
          } : (0, fY.isDiscordClient)() ? {
            text: YY("settingsMenu:exitGame"),
            onClick: () => {
              (0, CY.q)()
            }
          } : null), [QY, YY]),
          DQ = ZQ && !bY,
          GQ = "inGame" !== QY,
          AQ = DQ && GQ,
          LQ = GQ || GY === FY.w;
        (0, lY.useLayoutEffect)((() => {
          if (AQ) return vY.d.set({
            menuCoversPage: !0
          }), () => {
            vY.d.set({
              menuCoversPage: !1
            })
          }
        }), [AQ]);
        const mQ = (0, lY.useRef)(null),
          PQ = DQ && !(0, HQ.h)(GY) && "inGame" === QY;
        (0, JY.g)(mQ, PQ, ".EverythingMenuBackButton", "leave"), (0, JY.g)(mQ, PQ, ".EverythingMenuBody", "menu");
        const rQ = (0, mY.jsx)("div", {
          className: DY()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== IY
          }),
          onClick: KQ,
          children: (0, mY.jsx)(qY.j, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, mY.jsx)(yY.b, {
          showing: ZQ,
          globallyUniqueKey: vQ.e,
          alwaysMountChildren: !0,
          keepsMovement: CQ,
          doGameplayStartStopOnShow: "inGame" === QY,
          children: (0, mY.jsx)(oY.e, {
            className: DY()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: eY
            }),
            show: DQ,
            children: (0, mY.jsx)(pY.c, {
              close: KQ,
              togglePointerLock: !1,
              closeClassnameList: null !== IY ? jY.d : void 0,
              closeOnPressBackground: jY.h,
              children: (0, mY.jsxs)("div", {
                className: "EverythingMenu",
                ref: mQ,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": LQ ? "1" : "0.85"
                },
                children: [!(0, HQ.h)(GY) && (0, mY.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, mY.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [eQ && (0, mY.jsx)(qY.c, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: eQ.onClick,
                      children: eQ.text
                    }), (0, mY.jsx)(sY, {}), ZQ && PY && (0, mY.jsx)("div", {
                      ...VQ,
                      className: "EverythingMenuWallet",
                      title: YY("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, cY.o)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, mY.jsx)(hY.i, {})
                    })]
                  }), (0, mY.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: BQ,
                    "data-pad-tabs": "1",
                    children: [(0, mY.jsxs)("div", {
                      ...yQ(FY.n.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": GY === FY.n.SETTINGS ? "true" : void 0,
                      className: DY()("EverythingMenuTab EverythingMenuTabSettings", {
                        EverythingMenuTabActive: GY === FY.n.SETTINGS
                      }),
                      children: [YY("general:settings"), EY("OpenSettings", "pause")]
                    }), (0, mY.jsxs)("div", {
                      ...yQ(FY.n.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": GY === FY.n.CUSTOMISATION ? "true" : void 0,
                      className: DY()("EverythingMenuTab", {
                        EverythingMenuTabActive: GY === FY.n.CUSTOMISATION
                      }),
                      children: [YY("general:player"), EY("OpenCharacterCustomization")]
                    }), OY.featureFlags.useSocialFeatures && (0, mY.jsxs)("div", {
                      ...yQ(FY.n.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": GY === FY.n.SOCIAL ? "true" : void 0,
                      className: DY()("EverythingMenuTab", {
                        EverythingMenuTabActive: GY === FY.n.SOCIAL
                      }),
                      ...(0, MY.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, GY === FY.n.SOCIAL),
                      children: [YY("socialBar:social"), (0, mY.jsx)(nY.e, {})]
                    }), LY && (0, mY.jsx)("div", {
                      ...yQ(FY.n.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": GY === FY.n.SEASON_PASS ? "true" : void 0,
                      className: DY()("EverythingMenuTab", {
                        EverythingMenuTabActive: GY === FY.n.SEASON_PASS
                      }),
                      children: (0, aY.E)(YY, LY.seasonId)
                    }), pQ && Cq && (0, mY.jsx)(lY.Suspense, {
                      fallback: pQ,
                      children: (0, mY.jsx)(Cq.Shown, {
                        children: pQ
                      })
                    }), (0, SY.o)(dY) && (0, mY.jsxs)("div", {
                      ...yQ(FY.n.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": GY === FY.n.COSMETIC_SHOP ? "true" : void 0,
                      className: DY()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: GY === FY.n.COSMETIC_SHOP
                      }),
                      children: [(0, mY.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: YY("store:title")
                      }), "new" === wY && (0, mY.jsx)(XY.d, {}), tY && (0, mY.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === QY && (0, mY.jsxs)("div", {
                      ...yQ(FY.n.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": GY === FY.n.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: DY()("EverythingMenuTab", {
                        EverythingMenuTabActive: GY === FY.n.LOBBY_LEADERBOARD
                      }),
                      children: [YY("general:lobby"), EY("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, mY.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: rQ
                  })]
                }), (0, HQ.h)(GY) && null === IY && rQ, (0, HQ.h)(GY) && null !== IY && (0, HY.createPortal)(rQ, IY), (0, mY.jsxs)("div", {
                  ref: FQ,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, mY.jsx)(xH, {
                    show: GY === FY.n.SETTINGS,
                    setBeforeResumeCallback: NY
                  }), (0, mY.jsx)(GH, {
                    show: GY === FY.n.CUSTOMISATION
                  }), (0, mY.jsx)(TY.e.Provider, {
                    value: QQ,
                    children: (0, mY.jsx)(lY.Suspense, {
                      fallback: null,
                      children: (0, mY.jsx)(KY.d, {
                        show: GY === FY.n.SHOP,
                        LegacySidebar: rY
                      })
                    })
                  }), (0, mY.jsx)(rH, {
                    show: GY === FY.n.LOBBY_LEADERBOARD
                  }), PY && (0, mY.jsx)(bv, {
                    show: GY === FY.n.COSMETIC_SHOP
                  }), !PY && (0, mY.jsx)(Hv, {
                    show: GY === FY.n.COSMETIC_SHOP
                  }), (0, mY.jsx)(cv, {
                    show: GY === FY.n.SOCIAL
                  }), (0, mY.jsx)(Bq, {
                    show: GY === FY.n.SEASON_PASS
                  }), Cq && GY === FY.w && (0, mY.jsx)(lY.Suspense, {
                    fallback: null,
                    children: (0, mY.jsx)(Cq.Body, {})
                  })]
                }), (0, mY.jsx)(lY.Suspense, {
                  fallback: null,
                  children: (0, mY.jsx)(YQ.g, {})
                }), !(0, OY.isMobileApp)() && (0, kY.o)() && (0, xY.e)(AY.getPlayerRanks()) && (0, mY.jsx)(oY.e, {
                  ref: qQ,
                  className: DY()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: CQ
                  }),
                  show: fQ,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, mY.jsx)(uY.d, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: qQ
                    },
                    showing: ZQ && fQ,
                    verticalAlign: "center",
                    horizontalAlign: CQ ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  12532: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => LY,
      g: () => GY,
      i: () => AY
    });
    var lY = bY(2547),
      HY = bY(2596),
      vY = bY(4210),
      qY = bY(4148),
      BY = bY(4217),
      VY = bY(4283),
      yY = bY(4141),
      pY = bY(4179),
      ZY = bY(4158),
      fY = bY(4214);
    const CY = {
        ...yY.x,
        hudId: "tasks"
      },
      oY = {
        ...yY.h,
        hudId: "cosmetics"
      },
      FY = {
        ...yY.r,
        hudId: "scoreboard"
      },
      xY = {
        ...yY.l,
        hudId: "emotes"
      },
      KY = {
        ...yY.o,
        hudId: "invite"
      },
      eY = {
        ...yY.E,
        hudId: "invite"
      },
      DY = {
        id: "CodeEditor",
        icon: "code",
        noaAction: null,
        open: () => {
          (0, qY.k)(lY.gameBridge.lookup("localPos", null), "touch_button")
        }
      };

    function GY() {
      return function(YY, QY) {
        const bY = [...YY, ...QY];
        return (0, VY.B)(BY.B).flatMap((YY => bY.filter((QY => QY.hudId === YY))))
      }(function() {
        const YY = !!(0, ZY.k)("canCustomiseChar"),
          QY = [];
        return (0, yY.B)() && QY.push(CY), YY && QY.push(oY), QY.push(FY, xY), QY
      }(), function() {
        const YY = (0, HY.h)("connectedGame", fY.d);
        return (0, vY.e)() ? [KY] : YY ? [eY] : []
      }())
    }

    function AY() {
      const YY = GY();
      return BY.B.filter((QY => !VY.k.has(QY) || YY.some((YY => YY.hudId === QY))))
    }

    function LY() {
      return {
        rightOfCamera: (0, pY.b)() ? yY.t : null,
        leftEnd: null === (0, yY.A)() ? null : DY
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);