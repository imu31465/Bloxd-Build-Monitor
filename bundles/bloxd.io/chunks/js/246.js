export const id = 246;
export const ids = [246];
export const modules = {
  38417: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      LegacyEverythingMenu: () => bn
    });
    var kO = EO(58),
      LO = EO(74),
      zO = EO(21),
      nO = EO(1768),
      dO = EO(1434),
      BO = EO(1784),
      HO = EO(38069),
      QO = EO(6501),
      hO = EO(1358),
      VO = EO(741),
      tO = EO(1603),
      gO = EO(5922),
      wO = EO(399),
      bO = EO(6029),
      DO = EO(38075),
      UO = EO(1230),
      RO = EO.n(UO),
      KO = EO(1674),
      cO = EO(2648),
      FO = EO(1280),
      fO = EO(1265);

    function GO(OO) {
      return !!OO.iconElement || !!OO.faIcon
    }

    function ZO(OO) {
      let {
        items: yO,
        link: EO,
        onClick: kO,
        selectedItemId: LO,
        className: zO,
        padStartsOnTab: dO = !0
      } = OO;
      const {
        t: BO
      } = (0, hO.B)(), HO = (0, FO.m)(), QO = [];
      for (const nO of yO) {
        var VO;
        const OO = QO[QO.length - 1];
        var tO;
        if (OO && OO.title === (null !== (VO = nO.section) && void 0 !== VO ? VO : null)) OO.items.push(nO);
        else QO.push({
          title: null !== (tO = nO.section) && void 0 !== tO ? tO : null,
          items: [nO]
        })
      }
      const gO = HO && yO.every(GO);
      return (0, fO.jsxs)("div", {
        className: RO()("LegacyMenuSideBarBody", zO),
        "data-pad-tabs": "2",
        children: [QO.map(((OO, yO) => {
          var EO;
          return (0, fO.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [OO.title && (0, fO.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: BO(OO.title)
            }), OO.items.map((OO => {
              var yO;
              const EO = GO(OO);
              return (0, fO.jsxs)("div", {
                "data-pad-tab": !0,
                "data-menu-tab": OO.id,
                "data-pad-selected": LO === OO.id ? "true" : void 0,
                "data-pad-default-focus": dO && LO === OO.id || void 0,
                className: RO()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: LO === OO.id
                }),
                onClick: () => {
                  kO(OO.id)
                },
                children: [EO && (0, fO.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (yO = OO.iconElement) && void 0 !== yO ? yO : (0, fO.jsx)(KO.c, {
                    name: OO.faIcon
                  })
                }), (!HO || !EO) && (0, fO.jsx)("div", {
                  children: BO(OO.title)
                }), OO.redDot && (0, fO.jsx)(cO.c, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, OO.id)
            }))]
          }, null !== (EO = OO.title) && void 0 !== EO ? EO : yO)
        })), EO && (0, fO.jsxs)("div", {
          ...(0, nO.gb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": gO ? BO(EO.title) : void 0,
          title: gO ? BO(EO.title) : void 0,
          onClick: EO.onClick,
          children: [(0, fO.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, fO.jsx)(KO.c, {
              name: EO.faIcon
            })
          }), !gO && (0, fO.jsx)("div", {
            children: BO(EO.title)
          }), !gO && (0, fO.jsx)(KO.c, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var vO = EO(38149),
      JO = EO(2992),
      pO = EO(4365),
      mO = EO(2400),
      jO = EO(1693),
      sO = EO(11756),
      oO = EO(11534),
      iO = EO(2531),
      lO = EO(5303),
      TO = EO(92),
      uO = EO(1284),
      qO = EO(2879),
      xO = EO(4996),
      NO = EO(4991),
      IO = EO(5121);

    function YO() {
      const {
        t: OO
      } = (0, hO.B)(), {
        partyInformation: yO
      } = (0, qO.i)();
      return (0, fO.jsx)(nO.E, {
        className: "PlayWithFriendsButton SmallTextLight PlayWithFriendsButtonIconOnly",
        showPress: !0,
        ariaLabel: OO("socialBar:playWithFriends"),
        title: OO("socialBar:playWithFriends"),
        analyticsClick: (0, NO.m)("in_game_menu", null !== yO),
        onClick: () => {
          (0, xO.d)()
        },
        children: (0, fO.jsx)(KO.c, {
          name: "user-group"
        })
      })
    }

    function XO() {
      const {
        gameState: OO
      } = (0, zO.r)(["gameState"]);
      return "inGame" !== OO || !TO.featureFlags.useSocialFeatures || (0, IO.c)() ? null : (0, fO.jsx)(YO, {})
    }
    var aO = EO(4268),
      CO = EO(1787),
      PO = EO(4794),
      rO = EO(38180),
      WO = EO(38104),
      AO = EO(3966),
      eO = EO(4280),
      SO = EO(38366),
      MO = EO(5555),
      Oy = EO(38374),
      yy = EO(4234),
      Ey = EO(4978),
      ky = EO(1235),
      Ly = EO(1245),
      zy = EO(1468),
      ny = EO(6556);

    function dy(OO) {
      let {
        columnRef: yO,
        shown: EO = !0,
        ...LO
      } = OO;
      const zO = (0, kO.useRef)(null),
        {
          before: nO,
          after: dO
        } = (0, ny.f)(zO, "y");
      return (0, kO.useLayoutEffect)((() => {
        const OO = zO.current,
          yO = OO.querySelector(".ActiveMenuSideBarBodyTab");
        if (!yO || 0 === OO.clientHeight) return;
        const EO = parseFloat(getComputedStyle(OO).scrollPaddingTop) || 0,
          kO = OO.getBoundingClientRect(),
          LO = yO.getBoundingClientRect();
        LO.top < kO.top + EO ? OO.scrollTop -= kO.top + EO - LO.top : LO.bottom > kO.bottom - EO && (OO.scrollTop += LO.bottom - (kO.bottom - EO))
      }), [LO.selectedItemId, EO]), (0, fO.jsxs)("div", {
        ref: yO,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, fO.jsx)("div", {
          ref: zO,
          className: RO()("LegacyMenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: nO,
            MenuSidebarScrollMoreBelow: dO
          }),
          children: (0, fO.jsx)(ZO, {
            ...LO
          })
        }), dO && (0, fO.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, fO.jsx)(KO.c, {
            name: "angle-down"
          })
        })]
      })
    }
    var By = EO(3806),
      Hy = EO(1115),
      Qy = EO(4082),
      hy = EO(4692),
      Vy = EO(2436),
      ty = EO(3979),
      gy = EO(3981),
      wy = EO(2086),
      by = EO(1772),
      Dy = EO(9224),
      Uy = EO(37744),
      Ry = EO(4252);

    function Ky(OO) {
      let {
        setApplySettingsCallback: yO
      } = OO;
      const {
        clientEscMenuOptions: EO
      } = (0, zO.r)(["clientEscMenuOptions"]), [LO, dO] = (0, kO.useState)(!1), [BO, HO] = (0, kO.useState)(!1), [QO, hO] = (0, kO.useState)(6400), [VO, tO] = (0, kO.useState)(3600), [gO, wO] = (0, kO.useState)(!1), [bO, DO] = (0, kO.useState)(!1);

      function UO(OO) {
        const yO = "screenshot" === OO ? HO : dO;
        yO(!0);
        const EO = gO ? "normals" : bO ? "depth" : null;
        Uy.devTools.downloadScene(OO, {
          width: QO,
          height: VO,
          colouring: EO
        }).catch((OO => {
          console.error("Couldn't download the scene", OO)
        })).finally((() => {
          yO(!1)
        }))
      }
      return (0, fO.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, fO.jsxs)("div", {
          className: "SettingBox",
          children: [(0, fO.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, fO.jsx)(nO.d, {
            onClick: Ry.e,
            children: "Open Console"
          })]
        }), (0, fO.jsx)(Dy.d, {
          label: "Disable Ambient Occlusion",
          checked: EO.disableAmbientOcclusion,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              disableAmbientOcclusion: OO
            }), yO((() => Dy.l))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), Uy.devTools.supports("ambientLight") && (0, fO.jsx)(Dy.i, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: EO.ambientLightIntensity,
          onChange: OO => {
            Uy.devTools.setAmbientLightIntensity(OO).then((() => {
              zO.e.setClientEscMenuOptions({
                ambientLightIntensity: OO
              })
            })).catch((OO => {
              console.error("Couldn't set the ambient light", OO)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), Uy.devTools.supports("weaponRaycasts") && (0, fO.jsx)(Dy.d, {
          label: "Show Weapon Raycasts",
          checked: EO.showWeaponRaycasts,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              showWeaponRaycasts: OO
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, fO.jsx)(Dy.d, {
          label: "Hide Nametags",
          checked: EO.hideNametags,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              hideNametags: OO
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), Uy.devTools.supports("sceneDownload") && (0, fO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, fO.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, fO.jsx)(Dy.d, {
              label: "Apply normal-based coloring",
              checked: gO,
              onClick: OO => {
                wO(OO), OO && DO(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, fO.jsx)(Dy.d, {
              label: "Apply depth-based coloring",
              checked: bO,
              onClick: OO => {
                DO(OO), OO && wO(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, fO.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, fO.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, fO.jsx)(wy.d, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (OO, yO) => {
                  const EO = parseInt(OO) || 6400;
                  hO(EO)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: QO.toString()
              }), (0, fO.jsx)("span", {
                children: "X"
              }), (0, fO.jsx)(wy.d, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (OO, yO) => {
                  const EO = parseInt(OO) || 3600;
                  tO(EO)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: VO.toString()
              })]
            }), (0, fO.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, fO.jsxs)(nO.d, {
                onClick: () => {
                  UO("screenshot")
                },
                disabled: BO,
                children: [BO && (0, fO.jsx)(by.d, {}), "Download Screenshot"]
              }), (0, fO.jsxs)(nO.d, {
                onClick: () => {
                  UO("glb")
                },
                disabled: LO,
                children: [LO && (0, fO.jsx)(by.d, {}), "Download GLB"]
              })]
            })]
          }), (0, fO.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    EO(37759);
    var cy = EO(5315),
      Fy = EO(1286),
      fy = EO(6734),
      Gy = EO(37762),
      Zy = EO(4585),
      vy = EO(4597),
      Jy = EO(1829),
      py = EO(1418),
      my = EO(704),
      jy = EO(2601),
      sy = EO(2728),
      oy = EO(1812),
      iy = EO(404),
      ly = EO(672),
      Ty = EO(3990),
      uy = EO(2554),
      qy = EO(6268),
      xy = EO(37764),
      Ny = EO(37771),
      Iy = EO(6160),
      Yy = EO(4592),
      Xy = EO(37777),
      ay = EO(4407),
      Cy = EO(37795),
      Py = EO(37802),
      ry = EO(1431),
      Wy = EO(1387),
      Ay = EO(37804),
      ey = EO(5248),
      Sy = EO(4376),
      My = EO(4031);

    function OE(OO) {
      let {
        showing: yO
      } = OO;
      const {
        t: EO
      } = (0, hO.B)(), {
        data: kO,
        failed: LO
      } = (0, Sy.g)(ey.e, yO);
      return 0 === (null === kO || void 0 === kO ? void 0 : kO.length) || null === kO && !LO ? null : (0, fO.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, fO.jsx)("div", {
          className: "AccountSettingsLabel",
          children: EO("paymentHistory:title")
        }), null === kO && LO && (0, fO.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: EO("paymentHistory:loadFailed")
        }), null !== kO && (0, fO.jsx)("ul", {
          className: "PaymentHistoryList",
          children: kO.map((OO => (0, fO.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, fO.jsx)(My.d, {
              entry: OO
            }), (0, fO.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, fO.jsx)("div", {
                children: (0, My.i)(EO, OO)
              }), (0, fO.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(OO.at).toLocaleDateString(), "number" === typeof OO.orderId && ` \xb7 ${EO("paymentHistory:order",{orderId:OO.orderId})}`]
              })]
            })]
          }, (0, ey.b)(OO))))
        })]
      })
    }
    var yE = EO(4927),
      EE = EO(1391),
      kE = EO(1631),
      LE = EO(1056),
      zE = EO(1363),
      nE = EO(37780),
      dE = EO(37808),
      BE = EO(6760);

    function HE(OO) {
      let {
        showing: yO
      } = OO;
      const {
        userContext: EO,
        isUserContextUpdating: LO
      } = (0, uO.d)(), {
        t: dO
      } = (0, hO.B)(), [BO, HO] = (0, kO.useState)(!1), [QO, gO] = (0, kO.useState)(null), [wO, bO] = (0, kO.useState)(null), DO = (0, kO.useRef)(yO);
      (0, kO.useEffect)((() => (DO.current = yO, () => {
        DO.current = !1
      })), [yO]);
      const UO = LO || BO,
        RO = BO || LO && (null === wO || void 0 === wO ? void 0 : wO.account) === EO.whamm;
      return (0, fO.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, fO.jsxs)(nO.N, {
          onClick: async function() {
            if (!BO) {
              HO(!0);
              try {
                const OO = await async function() {
                  const [OO, yO] = await Promise.all([(0, nE.d)(), hE(EO)]);
                  if (!DO.current) return EE.e.ok();
                  const kO = (0, py.c)(EO.getPlayerName(), !TO.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await kE.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: kO
                        }
                      },
                      subtitle: (0, fO.jsx)(dE.h, {
                        warning: QE(EO.hasLogin(), yO),
                        subscriptions: OO
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: yO ? dO("auth:deleteAccountTypedConfirm", {
                        playerName: kO
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return EE.e.ok();
                  const LO = await (0, Fy.postJsonWithMetricsCookiesAndJsonResponse)(`${zE.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: zO.e.get("gameState")
                  }, {
                    retries: 3
                  }, EO.getMetricsCookies());
                  if (LO.error) return EE.e.error(LO.error);
                  const {
                    deletion: nO
                  } = LO;
                  await kE.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, fO.jsx)(dE.d, {
                      deletion: nO
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, VO.isDiscordClient)() && (await tO.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return BE.c.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), bO({
                    account: EO.whamm
                  }), (0, fy.g)(EO.whamm, {
                    keepStoredGuest: !0
                  }), EE.e.ok()
                }(), yO = OO.isError() ? OO.asError().message : null;
                gO(yO)
              } catch (OO) {
                console.error("Failed to delete account:", OO), gO(dO("auth:genericDeleteAccountError"))
              }
              HO(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: UO,
          children: [RO && (0, fO.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, fO.jsx)(by.d, {})
          }), dO("auth:deleteAccount")]
        }), QO && (0, fO.jsx)("div", {
          className: "DeleteAccountError",
          children: QO
        })]
      })
    }

    function QE(OO, yO) {
      return (0, VO.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : OO ? "auth:deleteAccountLossWarning" : yO ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function hE(OO) {
      try {
        const {
          accountCreatedAt: yO
        } = await (0, LE.l)(oy.d.getPlayerProfile(OO, {
          lowerCaseName: OO.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== yO && Date.now() - yO >= 7 * iy.f
      } catch (yO) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", yO), !0
      }
    }
    EO(37816);
    var VE = EO(5024),
      tE = EO(6135),
      gE = EO(6130);

    function wE(OO) {
      let {
        showing: yO
      } = OO;
      const {
        t: EO
      } = (0, hO.B)(), {
        data: kO,
        failed: LO
      } = (0, Sy.g)(VE.c, yO), zO = null === kO ? null : (0, VE.e)(kO);
      return (0, fO.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, fO.jsx)("div", {
          className: "AccountSettingsLabel",
          children: EO("settingsMenu:blockedAndIgnoredPlayers")
        }), null === zO && !LO && (0, fO.jsx)(by.d, {}), null === zO && LO && (0, fO.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [EO("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, fO.jsx)(nO.d, {
            className: "SmallTextLight",
            onClick: () => {
              VE.c.refresh()
            },
            children: EO("general:tryAgain")
          })]
        }), 0 === (null === zO || void 0 === zO ? void 0 : zO.length) && (0, fO.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: EO("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== zO && zO.length > 0 && (0, fO.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: zO.map((OO => {
            let {
              name: yO,
              exclusion: kO
            } = OO;
            const LO = gE.g[kO];
            return (0, fO.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, fO.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: yO
              }), (0, fO.jsx)(nO.g, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, tE.e)(LO, yO, {
                    chatMessage: null
                  })
                },
                children: EO(gE.k[LO].text)
              })]
            }, yO)
          }))
        })]
      })
    }
    const bE = (0, kO.memo)((function(OO) {
      var yO, EO;
      let {
        showing: LO,
        inGame: dO
      } = OO;
      const {
        t: BO,
        selectedLanguage: HO
      } = (0, hO.B)(), {
        hideSocialLocationFrom: QO
      } = (0, zO.r)(["hideSocialLocationFrom"]), tO = (0, iO.usePurchasesAllowed)(), gO = (0, yE.i)();
      (0, Yy.f)();
      const wO = (0, By.d)(),
        {
          userContext: bO,
          isUserContextUpdating: DO
        } = (0, uO.d)(),
        [UO, cO] = (0, kO.useState)(null !== (yO = bO.getPlayerName()) && void 0 !== yO ? yO : ""),
        [FO, GO] = (0, kO.useState)(null),
        ZO = (0, iy.Wb)((0, hO.q)(HO.code, "general:timeLeft"), bO.superRankInfo),
        vO = null === (EO = (0, Cy.b)(LO)) || void 0 === EO ? void 0 : EO.text,
        pO = Date.now(),
        mO = (0, uy.g)(pO),
        jO = (0, Ty.t)(pO),
        sO = (0, uy.e)(pO),
        oO = (0, Ty.o)(mO.id),
        {
          purchasing: lO,
          error: qO,
          purchase: xO
        } = (0, Zy.d)(vy.c),
        NO = sO && (0, fO.jsxs)(nO.j, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, ay.e)({
              productId: jO.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, fO.jsx)(Ty.h, {}), BO(oO.giftKey)]
        }),
        IO = (0, Ty.l)(bO.getPlayerRanks(), pO),
        YO = (0, Ty.q)(bO.superRankInfo, pO),
        XO = (0, Ny.c)(),
        aO = (0, Iy.b)(null !== YO && void 0 !== YO ? YO : pO, "superRankEnds:settingsLine"),
        PO = mO.id !== ly.u.id || (0, iy.nc)(bO.superRankInfo),
        rO = PO && !IO && (0, iy.nc)(bO.superRankInfo) ? bO.superRankInfo : null,
        WO = ZO ? BO("general:timeLeft", {
          time: ZO
        }) : !(PO && tO) && vO,
        [AO, eO] = (0, kO.useState)(!1),
        [SO, MO] = (0, kO.useState)(!1),
        Oy = (0, kO.useRef)(null),
        yy = (0, kO.useRef)(null);
      (0, cy.d)(yy, dO);
      const Ey = (0, kO.useRef)(null),
        Ly = (0, jy.d)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        zy = bO !== Fy.NULL_USER_CONTEXT && !bO.isLoggedIn(),
        ny = zy && 0 !== (null === Ly || void 0 === Ly ? void 0 : Ly.length),
        dy = zy && !bO.hasLogin(),
        [Hy, Qy] = (0, kO.useState)([]),
        [hy, Vy] = (0, kO.useState)(!1),
        ty = bO.playerHasRank("youtuber"),
        gy = (0, kO.useCallback)((() => oy.d.getPlayerProfile(bO, {
          lowerCaseName: bO.getPlayerName().toLowerCase()
        }).then((OO => {
          Qy(OO.socialLinks)
        })).catch((OO => {
          console.error("Failed to refresh social links", OO)
        }))), [bO]);

      function Uy(OO) {
        OO !== UO && ((0, py.m)(OO) ? (OO = (0, py.q)(OO), GO(BO("homePage:nameCharacters"))) : GO(null), Oy.current && (Oy.current.value = OO), cO(OO))
      }
      return (0, kO.useEffect)((() => (!0 === LO ? (clearInterval(Ey.current), Ey.current = setInterval(wO, 1e3)) : clearInterval(Ey.current), () => {
        clearInterval(Ey.current)
      })), [LO, wO]), (0, kO.useEffect)((() => {
        var OO;
        cO(null !== (OO = bO.getPlayerName()) && void 0 !== OO ? OO : "")
      }), [bO]), (0, kO.useEffect)((() => {
        if (!LO || !ty || DO) return;
        let OO = !1;
        return Vy(!0), Qy([]), oy.d.getPlayerProfile(bO, {
          lowerCaseName: bO.getPlayerName().toLowerCase()
        }).then((yO => {
          OO || Qy(yO.socialLinks)
        })).catch((OO => {
          console.error("Failed to load social links", OO)
        })).finally((() => {
          OO || Vy(!1)
        })), () => {
          OO = !0
        }
      }), [LO, ty, DO, bO]), (0, fO.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [dO && (0, fO.jsx)(ry.b, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: BO("settingsMenu:accountSettingsInGameWarning")
        }), (0, fO.jsxs)("div", {
          ref: yy,
          className: RO()("AccountSettingsLockable", {
            AccountSettingsLocked: dO
          }),
          "data-pad-ignore": dO || void 0,
          children: [(0, fO.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, fO.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [BO("homePage:discordNamePopupTitle"), (0, fO.jsxs)(Jy.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, my.i)({
                  name: bO.getPlayerName()
                }),
                onClick: () => {
                  ky.c.close()
                },
                children: [(0, fO.jsx)(KO.c, {
                  name: "arrow-up-right-from-square"
                }), " ", BO("profileCard:viewProfile")]
              })]
            }), (0, fO.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, fO.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [TO.featureFlags.canChangeName && (0, fO.jsx)(wy.d, {
                  className: "EnterName",
                  placeholderText: BO("homePage:enterName"),
                  maxLength: py.i,
                  defaultValue: UO,
                  onValueChange: OO => {
                    Uy(OO)
                  },
                  forcedText: AO || !TO.featureFlags.canChangeName ? UO : null,
                  blurOnEnter: !0,
                  domRef: Oy
                }), (0, fO.jsx)(nO.d, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    Uy((0, py.g)())
                  },
                  children: (0, fO.jsx)(KO.c, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !TO.featureFlags.canChangeName && (0, fO.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, py.c)(UO, !TO.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, fO.jsx)(nO.d, {
                className: "ChooseNameButton",
                disabled: AO || UO === bO.getPlayerName(),
                onClick: () => {
                  UO.length < py.j ? GO(BO("homePage:changeNameMinLengthError", {
                    length: py.j
                  })) : UO.length > py.i ? GO(BO("homePage:changeNameMaxLengthError", {
                    length: py.i
                  })) : (eO(!0), GO(null), (0, Gy.j)(bO, UO).then((OO => {
                    eO(!1), "taken" === OO.outcome ? GO(BO("homePage:nameTaken")) : "refused" === OO.outcome ? GO(OO.message) : "failed" === OO.outcome && GO(BO((0, Gy.f)(OO.failure)))
                  })))
                },
                children: BO("general:choose")
              })]
            }), FO && (0, fO.jsx)("div", {
              className: "ChooseAccNameError",
              children: FO
            })]
          }), (0, fO.jsx)(Dy.d, {
            label: (() => {
              if ((0, Wy.n)(QO)) {
                const OO = (0, hO.q)(HO.code, "general:timeLeft"),
                  yO = (0, iy.W)(OO, Date.now(), QO + Wy.j);
                return `${BO("settingsMenu:hideSocialLocation")} (${BO("general:timeLeft",{time:yO})})`
              }
              return BO("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const OO = !(0, Wy.n)(QO);
              (0, CO.reportAnalyticsClick)({
                id: "social.hide_location",
                value: OO ? "on" : "off"
              }), MO(!0), oy.d.setHideSocialLocation(bO, OO).then((() => {
                zO.e.set({
                  hideSocialLocationFrom: OO ? Date.now() : null
                })
              })).finally((() => {
                MO(!1)
              }))
            },
            checked: (0, Wy.n)(QO),
            disabled: SO
          }), ty && (0, fO.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, fO.jsx)("div", {
              className: "AccountSettingsLabel",
              children: BO("settingsMenu:socialLinks")
            }), hy && (0, fO.jsx)(by.d, {}), !hy && (0, fO.jsx)(Ay.d, {
              socialLinks: Hy,
              editable: !0,
              userContext: bO,
              onLinksUpdated: gy
            })]
          }), (0, fO.jsxs)("div", {
            className: "SettingBox",
            children: [(0, fO.jsx)("div", {
              className: "AccountSettingsLabel",
              children: BO(ny ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, fO.jsx)(sy.e, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), TO.featureFlags.useLogin && (null !== bO.loggedInInfo || bO.isLoggedIn()) && (0, fO.jsxs)(fO.Fragment, {
              children: [(0, fO.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, fO.jsxs)(nO.N, {
                onClick: () => {
                  (0, fy.g)(bO.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: bO.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, fO.jsx)(KO.c, {
                  name: "right-from-bracket"
                }), BO("auth:signOut")]
              })]
            })]
          }), null !== rO && (0, fO.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, fO.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, fO.jsx)(Ty.e, {
                tierId: rO.tier
              })
            }), (0, fO.jsx)(Xy.c, {
              showing: LO
            })]
          }), !IO && tO && (0, fO.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, fO.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, fO.jsx)(Ty.e, {
                tierId: mO.id
              })
            }), null !== YO && (0, fO.jsx)(qy.e, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: YO,
              timeLeft: XO ? aO : void 0
            }), (0, fO.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, fO.jsxs)(nO.j, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, JO.r)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, fO.jsx)(Ty.h, {}), BO(null !== YO ? "store:upgradeToHyperRank" : oO.getKey)]
              }), null !== YO && (0, fO.jsx)(xy.b, {
                className: "AccountSettingsHyperRankProlong"
              }), NO]
            }), (0, fO.jsx)(yE.b, {
              ...gO
            })]
          }), IO && (0, fO.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, fO.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, fO.jsx)(Ty.e, {
                tierId: mO.id
              }), WO && (0, fO.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", WO, ")"]
              })]
            }), PO && (0, fO.jsx)(Xy.c, {
              showing: LO
            }), tO && sO && (0, fO.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, iy.nc)(bO.superRankInfo) && (0, fO.jsx)(Py.c, {
                subscribable: mO.id === ly.g.id,
                days: jO.product.days,
                price: jO.price,
                buying: lO,
                onBuyDays: () => {
                  xO(jO.id, "accountSettings")
                }
              }), NO]
            }), qO && (0, fO.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: BO(qO)
            }), (0, fO.jsx)(yE.b, {
              ...gO
            })]
          }), (0, fO.jsx)(OE, {
            showing: LO
          }), TO.featureFlags.useSocialFeatures && (0, fO.jsx)(wE, {
            showing: LO
          }), (0, fO.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, fO.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, fO.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: BO(DE(dy, ny))
              }), (0, VO.isDiscordClient)() && (0, fO.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: BO("auth:discordActivityKickWarning")
              }), (0, fO.jsx)(HE, {
                showing: LO
              })]
            }), (0, fO.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: BO(dy ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function DE(OO, yO) {
      return OO ? yO ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    EO(37820);
    var UE = EO(37829),
      RE = EO(5107),
      KE = EO(1400),
      cE = EO(1745),
      FE = EO(37839),
      fE = EO(37858);
    const GE = [.8, .9, 1, 1.1, 1.25],
      ZE = (0, kO.memo)((function(OO) {
        let {
          inGame: yO
        } = OO;
        const {
          t: EO,
          selectedLanguage: kO
        } = (0, hO.B)(), {
          clientEscMenuOptions: LO,
          showDebugOverlay: nO,
          isTouchScreen: dO
        } = (0, zO.r)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), BO = (0, Qy.k)("hideCoordinates");
        let HO = "settingsMenu:showCoordinates",
          QO = "settingsMenu:showChunkCoordinates";

        function VO(OO) {
          const yO = new Intl.DisplayNames([OO], {
            type: "language"
          }).of(OO);
          return yO.charAt(0).toUpperCase() + yO.slice(1)
        }
        return BO && (HO = "settingsMenu:showCoordinatesHidden", QO = "settingsMenu:showChunkCoordinatesHidden"), (0, fO.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [yO && TO.featureFlags.canUseInviteLinks && (0, fO.jsxs)("div", {
            className: "SettingBox",
            children: [(0, fO.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: EO("settingsMenu:inviteLink")
            }), (0, fO.jsx)(UE.c, {})]
          }), (0, fO.jsxs)("div", {
            className: "SettingBox",
            children: [(0, fO.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: EO("settingsMenu:language")
            }), (0, fO.jsx)(RE.c, {
              options: Object.entries(hO.n).map((OO => {
                let [yO, EO] = OO;
                return {
                  label: (0, fO.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, fO.jsx)("img", {
                      src: EO.flagImg,
                      alt: "flag"
                    }), (0, fO.jsxs)("span", {
                      children: [VO(yO), " ", (0, fO.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", yO, ")"]
                      })]
                    })]
                  }),
                  value: yO
                }
              })),
              value: kO.code,
              onChange: OO => {
                KE.d.get().setCurrentLanguage(OO.value)
              }
            })]
          }), (0, fO.jsx)(Dy.e, {
            label: EO("settingsMenu:uiSize"),
            options: GE.map((OO => ({
              value: String(OO),
              label: `${Math.round(100*OO)}%`
            }))),
            value: String(LO.uiSize),
            onChange: OO => {
              zO.e.setClientEscMenuOptions({
                uiSize: Number(OO)
              })
            },
            circleInfoText: EO("settingsMenu:uiSizeInfo")
          }), yO && dO && (0, fE.c)() && (0, fO.jsx)(FE.e, {}), !(0, TO.isMobileApp)() && (0, cE.f)() && TO.featureFlags.useForceRotateForceFullscreenOverlay && (0, fO.jsx)(Dy.d, {
            label: EO("settingsMenu:disableFullscreenMode"),
            checked: LO.disableFullscreen,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                disableFullscreen: OO
              })
            }
          }), (0, fO.jsx)(Dy.d, {
            label: EO(HO),
            checked: LO.showCoordinates,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showCoordinates: OO
              })
            },
            disabled: BO
          }), (0, fO.jsx)(Dy.d, {
            label: EO(QO),
            checked: LO.showChunkCoordinates,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showChunkCoordinates: OO
              })
            },
            disabled: BO
          }), (0, fO.jsx)(Dy.d, {
            label: EO("settingsMenu:showFps"),
            checked: LO.showFPS,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showFPS: OO
              })
            }
          }), (0, fO.jsx)(Dy.d, {
            label: EO("settingsMenu:disableBunnyHopping"),
            checked: LO.disableBunnyHopping,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                disableBunnyHopping: OO
              })
            }
          }), (0, tO.v)() && (0, fO.jsx)(Dy.d, {
            label: EO("settingsMenu:showChat"),
            checked: LO.showChat,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showChat: OO
              })
            }
          }), (0, fO.jsx)(Dy.d, {
            label: EO("settingsMenu:showDebugOverlay"),
            checked: nO,
            onClick: OO => {
              zO.e.set({
                showDebugOverlay: OO
              })
            }
          }), TO.featureFlags.useSocialFeatures && (0, fO.jsx)(Dy.d, {
            label: EO("settingsMenu:showFriendOnlineToasts"),
            checked: LO.showFriendOnlineToasts,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showFriendOnlineToasts: OO
              })
            }
          }), (0, fO.jsx)(Dy.d, {
            label: EO("settingsMenu:showNewItemIndicator"),
            checked: LO.showNewItemIndicator,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showNewItemIndicator: OO
              })
            }
          }), (0, fO.jsx)(Dy.d, {
            label: EO("settingsMenu:showTeamSymbols"),
            checked: LO.showTeamSymbols,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showTeamSymbols: OO
              })
            },
            circleInfoText: EO("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      vE = (0, kO.memo)((function() {
        const {
          t: OO
        } = (0, hO.B)(), {
          soundVolume: yO,
          musicVolume: EO,
          clientEscMenuOptions: kO
        } = (0, zO.r)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, fO.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, fO.jsx)(Dy.i, {
            name: OO("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: EO,
            onChange: OO => {
              zO.e.set({
                musicVolume: Math.round(100 * OO) / 100
              })
            },
            format: OO => OO.toFixed(2)
          }), (0, fO.jsx)(Dy.i, {
            name: OO("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: yO,
            onChange: OO => {
              zO.e.set({
                soundVolume: Math.round(100 * OO) / 100
              })
            },
            format: OO => OO.toFixed(2)
          }), (0, fO.jsx)(Dy.d, {
            label: OO("settingsMenu:showSoundDirections"),
            checked: kO.showSoundDirections,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showSoundDirections: OO
              })
            },
            circleInfoText: OO("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var JE = EO(1022),
      pE = EO(37865),
      mE = EO(2762),
      jE = EO(37868),
      sE = EO(2944);
    const oE = {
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
      iE = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function lE(OO) {
      let {
        setting: yO,
        value: EO
      } = OO;
      const {
        t: LO
      } = (0, hO.B)(), zO = (0, mE.e)(), [nO, dO] = (0, kO.useState)(null), [BO, HO] = (0, kO.useState)(!1), [QO, VO] = (0, kO.useState)(null);
      return (0, kO.useEffect)((() => {
        "remindersOn" === yO && (0, sE.f)().then((OO => {
          zO.current && VO((() => OO))
        }), (OO => {
          console.error("Couldn't tell whether this device can take push notifications:", OO)
        }))
      }), [yO, zO]), (0, fO.jsx)(Dy.d, {
        className: RO()({
          DailyDropSettingFailed: BO
        }),
        label: LO(iE[yO].label),
        checked: null !== nO && void 0 !== nO ? nO : EO,
        note: BO ? LO("dailyDrop:settingFailed") : void 0,
        onClick: OO => {
          null === nO && (dO(OO), HO(!1), OO && null !== QO && QO().catch((OO => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", OO)
          })), (0, eO.o)("daily_drop.setting", `${iE[yO].reportAs}_${OO?"on":"off"}`), "remindersOn" === yO && (0, jE.k)(), (0, eO.s)("hidden" === yO ? {
            hidden: OO
          } : {
            remindersOn: OO
          }).catch((OO => {
            console.error(`Failed to save the Lucky Skin Block's ${yO} setting:`, OO), zO.current && HO(!0)
          })).finally((() => {
            zO.current && dO(null)
          })))
        }
      })
    }
    const TE = (0, kO.memo)((function() {
      const {
        t: OO
      } = (0, hO.B)(), {
        clientEscMenuOptions: yO
      } = (0, zO.r)(["clientEscMenuOptions"]), {
        userContext: EO
      } = (0, uO.d)(), kO = EO.dailyDrop;
      return (0, fO.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [TO.featureFlags.useSocialFeatures && (0, fO.jsx)(Dy.e, {
          label: OO("notificationSettings:friendRequests"),
          options: JE.b.map((yO => ({
            value: yO,
            label: OO(oE[yO].label)
          }))),
          value: yO.friendRequestNotifications,
          onChange: OO => {
            zO.e.setClientEscMenuOptions({
              friendRequestNotifications: OO
            })
          },
          circleInfoText: (0, fO.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: JE.b.map((yO => (0, fO.jsxs)("div", {
              children: [(0, fO.jsx)("b", {
                children: OO(oE[yO].label)
              }), ": ", OO(oE[yO].info)]
            }, yO)))
          })
        }), null !== kO && (0, fO.jsxs)(fO.Fragment, {
          children: [(0, fO.jsx)(lE, {
            setting: "remindersOn",
            value: kO.remindersOn
          }), (0, fO.jsx)(lE, {
            setting: "hidden",
            value: kO.hidden
          })]
        }), (0, fO.jsx)(pE.e, {})]
      })
    }));
    var uE = EO(37686),
      qE = EO(809),
      xE = EO(922),
      NE = EO(984),
      IE = EO(5411),
      YE = EO(5402),
      XE = EO(692),
      aE = EO(24),
      CE = EO(37875),
      PE = EO(37881),
      rE = EO(37684),
      WE = EO(37897),
      AE = EO(6444),
      eE = EO(37916),
      SE = EO(37924),
      ME = EO(37932),
      Ok = EO(32);

    function yk(OO) {
      var yO, LO, nO;
      let {
        minChunkAddDist: dO,
        getValue: BO,
        onChange: HO,
        setApplySettingsCallback: QO
      } = OO;
      const {
        t: VO
      } = (0, hO.B)(), {
        clientEscMenuOptions: tO
      } = (0, zO.r)(["clientEscMenuOptions", "showDistantNametags"]), gO = (0, kO.useRef)(tO.antiAliasing), bO = (0, kO.useRef)(tO.useWebGpu), [DO, UO] = (0, kO.useState)(null), [KO, cO] = (0, kO.useState)(!1), [FO, GO] = (0, kO.useState)((() => (0, YE.f)(TO.featureFlags.settings.canUseShaderPacks))), [ZO] = (0, kO.useState)((() => zO.e.isWebGpuDefaultOff())), [vO] = (0, kO.useState)(xE.i), [JO] = (0, kO.useState)(NE.h), [pO] = (0, kO.useState)((() => !0 === Ok.i.getItem(wO.Wb)));
      (0, kO.useEffect)((() => {
        let OO = !1;
        return (0, TO.hasUsableWebGpuAdapter)().then((async yO => {
          const EO = !yO && await (0, ME.c)();
          OO || (UO(yO || EO), cO(EO))
        })), (0, YE.m)(TO.featureFlags.settings.canUseShaderPacks) && (0, IE.h)().then((async yO => {
          const kO = null !== yO && await async function(OO) {
            const [{
              isShaderPackActive: yO
            }, {
              loadPageShaderPackCompiler: kO
            }] = await Promise.all([EO.e(183).then((() => EO(9204))), Promise.all([EO.e(104), EO.e(176)]).then((() => EO(9164)))]);
            return yO(OO, await kO())
          }(yO);
          OO || GO(kO)
        })), () => {
          OO = !0
        }
      }), []);
      const mO = (!(FO && !pO) || !KO) && DO,
        jO = (0, PE.c)(tO.useWebGpu, mO, FO, ZO, vO, JO),
        sO = (0, Qy.k)("lightingOverride"),
        oO = !(0, XE.C)(sO);
      let iO = "settingsMenu:enableLighting";
      oO && (iO = sO ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const lO = OO => {
          var yO, EO;
          const kO = null !== (yO = OO.antiAliasing) && void 0 !== yO ? yO : tO.antiAliasing,
            LO = null !== (EO = OO.useWebGpu) && void 0 !== EO ? EO : tO.useWebGpu,
            zO = kO !== gO.current || LO !== bO.current;
          QO(zO ? () => Dy.l : null)
        },
        uO = (0, Qy.k)("fogChunkDistanceOverride"),
        qO = (0, Qy.k)("fogBlockDistanceOverride"),
        xO = !(0, XE.C)(uO) || !(0, XE.C)(qO),
        NO = xO ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [IO, YO] = (0, uE.c)(dO),
        [XO, aO] = (0, SE.b)(dO),
        CO = VO("settingsMenu:chunkLoadDistanceDeviceLimit"),
        PO = Math.min(null !== (yO = BO("chunkHorizAddDist")) && void 0 !== yO ? yO : dO[0], XO),
        [rO] = (0, kO.useState)((() => (0, rE.k)("chunkHorizAddDist"))),
        [WO] = (0, kO.useState)((() => (0, rE.k)("chunkVertAddDist"))),
        AO = !xO && (0, rE.d)(tO, PO);
      return (0, fO.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, fO.jsx)(Dy.i, {
          name: VO("settingsMenu:horizontalChunkLoadDistance"),
          min: dO[0],
          max: IO,
          selectableMax: XO,
          cappedNote: CO,
          cappedNoteOnPush: !0,
          formatLabel: (0, rE.j)(XO, rO, dO),
          step: 1,
          initValue: PO,
          onChange: OO => {
            !0 === BO("showFog") && OO < BO("fogChunkDistance") && HO("fogChunkDistance", OO), HO("chunkHorizAddDist", OO, rO.toSave(OO, XO, dO)), aE.l.Bh("updatedChunkLoadDist")
          },
          circleInfoText: VO("settingsMenu:chunkLoadDistanceInfo")
        }), (0, fO.jsx)(Dy.i, {
          name: VO("settingsMenu:verticalChunkLoadDistance"),
          min: dO[1],
          max: YO,
          selectableMax: aO,
          cappedNote: CO,
          cappedNoteOnPush: !0,
          formatLabel: (0, rE.j)(aO, WO, dO),
          step: 1,
          initValue: Math.min(null !== (LO = BO("chunkVertAddDist")) && void 0 !== LO ? LO : dO[1], aO),
          onChange: OO => {
            HO("chunkVertAddDist", OO, WO.toSave(OO, aO, dO)), aE.l.Bh("updatedChunkLoadDist")
          },
          circleInfoText: VO("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, fO.jsx)(Dy.d, {
          label: VO("settingsMenu:chunkFadeIn"),
          checked: tO.chunkFadeIn,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              chunkFadeIn: OO
            })
          },
          circleInfoText: VO("settingsMenu:chunkFadeInInfo")
        }), Uy.devTools.supports("chunkBorders") && (0, fO.jsx)(Dy.d, {
          label: VO("settingsMenu:showChunkBorders"),
          checked: tO.showChunkBorders,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              showChunkBorders: OO
            })
          },
          circleInfoText: VO("settingsMenu:showChunkBordersInfo")
        }), (0, fO.jsx)(Dy.d, {
          label: VO(iO),
          checked: tO.enableLighting,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              enableLighting: OO
            })
          },
          disabled: oO
        }), (0, fO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, fO.jsx)(Dy.d, {
            label: VO(NO),
            checked: tO.showFog,
            onClick: OO => {
              zO.e.setClientEscMenuOptions({
                showFog: OO
              })
            },
            disabled: xO,
            className: RO()({
              SettingBoxWarning: AO
            })
          }), (0, fO.jsx)(Dy.i, {
            name: VO("settingsMenu:fogChunkDistance"),
            min: dO[0],
            max: qE.i.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (nO = tO.fogChunkDistance) && void 0 !== nO ? nO : dO[0],
            onChange: OO => {
              zO.e.setClientEscMenuOptions({
                fogChunkDistance: OO
              }), aE.l.Bh("fogChunkDistanceChanged", OO)
            },
            circleInfoText: VO("settingsMenu:fogChunkDistanceInfo"),
            disabled: xO || !1 === BO("showFog"),
            className: RO()({
              SettingBoxWarning: AO
            })
          }), AO && (0, fO.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: VO("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, fO.jsx)(CE.e, {}), (0, fO.jsx)(Dy.d, {
          label: VO("settingsMenu:disableViewBobbing"),
          checked: tO.disableBobbing,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              disableBobbing: OO
            })
          },
          circleInfoText: VO("settingsMenu:disableViewBobbingInfo")
        }), (0, fO.jsx)(Dy.d, {
          label: VO("settingsMenu:antiAliasing"),
          checked: tO.antiAliasing,
          onClick: OO => {
            lO({
              antiAliasing: OO
            }), (0, AE.i)("antiAliasing"), zO.e.setClientEscMenuOptions({
              antiAliasing: OO
            })
          },
          circleInfoText: VO("settingsMenu:antiAliasingInfo")
        }), (0, fO.jsx)(WE.e, {}), (0, fO.jsx)(Dy.d, {
          label: VO("settingsMenu:pixelSmoothing"),
          checked: tO.pixelSmoothing,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              pixelSmoothing: OO
            })
          },
          circleInfoText: VO("settingsMenu:pixelSmoothingInfo")
        }), (0, fO.jsx)(Dy.d, {
          label: VO("settingsMenu:distantNametags"),
          checked: (0, eE.b)(),
          onClick: OO => {
            zO.e.set({
              showDistantNametags: OO
            })
          },
          circleInfoText: VO("settingsMenu:distantNametagsInfo")
        }), (0, fO.jsx)(Dy.d, {
          label: VO(jO.translationKey),
          checked: jO.checked,
          onClick: OO => {
            lO({
              useWebGpu: OO
            }), zO.e.setWebGpuSettingByToggle(OO)
          },
          circleInfoText: VO("settingsMenu:newWebGpuInfo"),
          disabled: jO.disabled
        })]
      })
    }
    var Ek = EO(6435),
      kk = (EO(11779), EO(2407)),
      Lk = EO(2411),
      zk = EO(718),
      nk = EO(860),
      dk = EO(2417),
      Bk = EO(2423),
      Hk = EO(11784),
      Qk = EO(11792),
      hk = EO(11797),
      Vk = EO(11804),
      tk = EO(11818),
      gk = EO(11833),
      wk = EO(12290);

    function bk() {
      var OO, yO, EO, kO;
      const LO = (0, wk.h)(),
        zO = (0, wk.c)();
      return (0, fO.jsx)(gk.f, {
        legacyRow: {
          rowIcons: LO,
          pinnedIcons: {
            rightOfCamera: null !== (OO = null === (yO = zO.rightOfCamera) || void 0 === yO ? void 0 : yO.icon) && void 0 !== OO ? OO : null,
            leftEnd: null !== (EO = null === (kO = zO.leftEnd) || void 0 === kO ? void 0 : kO.icon) && void 0 !== EO ? EO : null
          }
        }
      })
    }
    const Dk = [function() {
      return (0, fO.jsx)(gk.d, {
        Editor: bk
      })
    }, Vk.c, hk.c, function() {
      return (0, fO.jsx)(Qk.c, {})
    }, tk.c];

    function Uk() {
      return (0, fO.jsx)(fO.Fragment, {
        children: Dk.map(((OO, yO) => (0, fO.jsx)(OO, {}, yO)))
      })
    }
    var Rk = EO(11898),
      Kk = EO(6311);

    function ck() {
      const {
        t: OO
      } = (0, hO.B)(), {
        isTouchScreen: yO,
        clientEscMenuOptions: EO,
        gameState: LO
      } = (0, zO.r)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), dO = (0, Qy.k)("ezBridging"), BO = (0, Qy.k)("ezTowering"), HO = "inGame" !== LO || !0 === dO, QO = (0, nk.g)(), VO = null !== QO && ("inGame" !== LO || !0 === BO), [, tO] = (0, kO.useReducer)((OO => OO + 1), 0), gO = (0, Hk.c)(), [wO, bO] = (0, kO.useState)(Kk.d);
      return (0, fO.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [gO && (0, fO.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, fO.jsx)("div", {
            children: OO("controller:settingsControlsNote")
          }), (0, fO.jsx)(nO.X, {
            onClick: () => {
              zO.e.set({
                openSettingsCategory: "controller"
              })
            },
            children: OO("controller:settingsOpenController")
          })]
        }), (0, TO.isTouchscreen)() && !(0, TO.isMobile)() ? (0, fO.jsx)(fO.Fragment, {
          children: (0, fO.jsx)(Dy.d, {
            label: OO("settingsMenu:useTouchControls"),
            checked: wO,
            onClick: OO => {
              (0, Kk.b)(OO), bO(OO)
            }
          })
        }) : null, yO && (0, fO.jsx)(Uk, {}), (yO || gO) && (0, fO.jsx)(Rk.e, {}), HO && (0, fO.jsx)(Dy.d, {
          label: OO("settingsMenu:ezBridging"),
          checked: EO.ezBridging,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              ezBridging: OO
            })
          },
          circleInfoText: OO("settingsMenu:ezBridgingInfo")
        }), VO && (0, fO.jsx)(Dy.d, {
          label: OO("settingsMenu:ezTowering"),
          checked: EO.ezTowering,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              ezTowering: OO
            })
          },
          circleInfoText: OO("jump" === QO ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, fO.jsx)(Dy.d, {
          label: OO("settingsMenu:crouchToggle"),
          checked: EO.crouchIsToggle,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              crouchIsToggle: OO
            })
          },
          circleInfoText: OO("settingsMenu:crouchToggleInfo")
        }), (0, fO.jsx)(Dy.d, {
          label: OO("settingsMenu:hideUiToggle"),
          checked: EO.hideUiIsToggle,
          onClick: OO => {
            zO.e.setClientEscMenuOptions({
              hideUiIsToggle: OO
            })
          },
          circleInfoText: OO("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, zk.d)() && (0, fO.jsx)(Dy.i, {
          name: OO("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: EO.touchscreenSensitivity,
          onChange: OO => {
            zO.e.setClientEscMenuOptions({
              touchscreenSensitivity: OO
            })
          }
        }), !(0, TO.isMobile)() && (0, fO.jsx)(Dy.i, {
          name: OO("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: EO.mouseSensitivity,
          onChange: OO => {
            zO.e.setClientEscMenuOptions({
              mouseSensitivity: OO
            })
          }
        }), !(0, TO.isMobile)() && (0, fO.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, fO.jsx)("div", {
            className: "SliderText",
            children: OO("settingsMenu:keyBindings")
          }), kk.f.map((yO => (0, fO.jsx)(Fk, {
            title: OO(yO.name.translationKey, yO.name.params),
            defaultOpen: kk.h.has(yO.id),
            children: yO.actions.map((OO => (0, fO.jsx)(fk, {
              noaAction: OO,
              forceUpdate: tO,
              clashesWith: yO.clashesWith,
              showPadGlyph: gO
            }, OO)))
          }, yO.name.translationKey))), (0, fO.jsx)(nO.N, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, kk.F)(), tO()
            },
            children: OO("controls:resetBindings")
          })]
        })]
      })
    }

    function Fk(OO) {
      let {
        title: yO,
        defaultOpen: EO,
        children: LO
      } = OO;
      const [zO, nO] = (0, kO.useState)(EO);
      return (0, fO.jsxs)("div", {
        className: RO()("ControlsSection", {
          Collapsed: !zO
        }),
        children: [(0, fO.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            nO(!zO)
          },
          children: [(0, fO.jsx)("div", {
            className: "ControlsSectionTitle",
            children: yO
          }), (0, fO.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), zO && (0, fO.jsx)("div", {
          className: "ControlsSectionRows",
          children: LO
        })]
      })
    }

    function fk(OO) {
      let {
        noaAction: yO,
        forceUpdate: EO,
        clashesWith: LO,
        showPadGlyph: zO
      } = OO;
      const {
        t: dO
      } = (0, hO.B)(), BO = (0, Bk.e)(yO), [HO, QO] = (0, kO.useState)(!1), [VO, tO] = (0, kO.useState)("controls:clickToEnterNewBinding"), [gO, wO] = (0, kO.useState)(null), [bO, DO] = (0, kO.useState)(null), UO = (0, kO.useRef)(null);
      (0, kO.useEffect)((() => {
        HO && UO.current && UO.current.focus()
      }), [HO]);
      const KO = kk.w[yO].filter((OO => Lk.i[OO]));
      let cO = null;
      const FO = [],
        GO = LO.flatMap((OO => {
          var yO, EO;
          return null !== (yO = null === (EO = kk.f.find((yO => yO.id === OO))) || void 0 === EO ? void 0 : EO.actions) && void 0 !== yO ? yO : []
        }));
      for (const kO of GO) {
        if (kO === yO) continue;
        const OO = kk.w[kO];
        for (const yO of OO) KO.includes(yO) && FO.push(dO(kk.x[kO].translationKey, kk.x[kO].params))
      }
      FO.length > 0 && (cO = dO("controls:sharedBindingsWarning") + " ", cO += FO.join(", "));
      const ZO = () => {
          QO(!1), wO(null), tO("controls:clickToEnterNewBinding"), DO(null)
        },
        vO = () => "BindingInput_" + yO;
      return (0, fO.jsxs)(ry.b, {
        level: 3,
        surface: "panel",
        className: RO()("ControlRow", {
          WarningBorder: null !== cO
        }),
        children: [(0, fO.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, fO.jsxs)("div", {
            className: "ControlName",
            children: [dO(kk.x[yO].translationKey, kk.x[yO].params), zO && BO && (0, fO.jsx)(dk.b, {
              glyph: BO,
              className: "ControlPadGlyph"
            })]
          }), (0, fO.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, fO.jsxs)("div", {
              className: "ControlBindingsList",
              children: [KO.map((OO => (0, fO.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, fO.jsx)("div", {
                  children: (0, kk.n)(OO)
                }), (0, fO.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const kO = (0, kk.B)(yO, OO);
                    kO.isError() ? DO(kO.asError().message) : DO(null), EO()
                  },
                  children: "\xd7"
                })]
              }, OO))), !HO && (0, fO.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  QO(!0), DO(null)
                },
                children: (0, fO.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), HO && (0, fO.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, fO.jsxs)("div", {
                className: "InputContainer",
                children: [(0, fO.jsx)("div", {
                  className: "InputOverlay",
                  children: gO ? (0, kk.n)(gO) : (0, fO.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: dO(VO)
                  })
                }), (0, fO.jsx)("input", {
                  ref: UO,
                  id: vO(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: OO => {
                    if ("Escape" === OO.code) return ZO(), OO.preventDefault(), void OO.stopPropagation();
                    const yO = OO.code;
                    Lk.d.includes(yO) ? (DO(null), wO(yO)) : (DO("controls:keyIsReserved"), wO(null)), OO.preventDefault(), OO.stopPropagation()
                  },
                  onMouseDown: OO => {
                    const yO = "Mouse" + (OO.button + 1);
                    document.activeElement && document.activeElement.id === vO() ? Lk.d.includes(yO) ? (DO(null), wO(yO)) : (DO("controls:keyIsReserved"), wO(null)) : tO("controls:enterNewBinding"), OO.stopPropagation()
                  },
                  onBlur: () => {
                    tO("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, fO.jsx)(nO.d, {
                onPointerDown: OO => {
                  OO.preventDefault()
                },
                onClick: () => {
                  (0, kk.e)(yO, gO), EO(), ZO()
                },
                className: "ControlBindingAddButton",
                disabled: null === gO,
                children: dO("general:add")
              }), (0, fO.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  ZO()
                },
                children: "\xd7"
              })]
            }), bO && (0, fO.jsx)("div", {
              className: "ControlBindingError",
              children: dO(bO)
            })]
          })]
        }), cO && (0, fO.jsx)("div", {
          className: "ControlRowWarning",
          children: cO
        })]
      })
    }
    EO(37939);
    var Gk = EO(37946),
      Zk = EO(37952),
      vk = EO(37966),
      Jk = EO(37980),
      pk = EO(37992),
      mk = EO(37999),
      jk = EO(38003);
    let sk = "sky";

    function ik(OO) {
      let {
        showing: yO
      } = OO;
      const {
        t: EO
      } = (0, hO.B)(), {
        isTouchScreen: LO,
        gameState: dO,
        clientEscMenuOptions: BO
      } = (0, zO.r)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), HO = (0, jk.i)(), [QO, VO] = (0, kO.useState)(sk), tO = OO => {
        sk = OO, VO(OO)
      }, [gO, wO] = (0, kO.useState)(!1);
      return (0, kO.useEffect)((() => {
        yO || wO(!1)
      }), [yO]), (0, fO.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, fO.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, fO.jsx)(pk.c, {
            className: "CrosshairPreviewStage",
            settings: HO,
            touch: LO,
            backdrop: QO,
            label: EO("crosshairSettings:preview"),
            children: (0, fO.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, fO.jsx)(Jk.e, {
                backdrop: QO,
                onChange: tO
              }), (0, fO.jsxs)(nO.X, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  wO(!0)
                },
                children: [(0, fO.jsx)(KO.c, {
                  name: "expand"
                }), " ", EO("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, fO.jsx)("div", {
          className: "SettingBox",
          children: (0, fO.jsx)(Jk.g, {
            settings: HO,
            touch: LO,
            backdrop: QO,
            onChange: jk.d
          })
        }), (0, fO.jsx)(mk.c, {
          settings: HO,
          onChange: jk.d
        }), LO && (0, fO.jsx)(Qk.c, {
          note: (0, Gk.g)(LO, BO.touchActionButtons) ? EO("crosshairSettings:touchNote") : void 0
        }), (0, fO.jsx)(Zk.b, {
          settings: HO,
          onChange: jk.d
        }), gO && (0, fO.jsx)(vk.d, {
          settings: HO,
          touch: LO,
          backdrop: QO,
          onBackdrop: tO,
          inGame: "inGame" === dO,
          onChange: jk.d,
          onClose: () => {
            wO(!1)
          }
        })]
      })
    }
    var lk = EO(1705),
      Tk = EO(7470),
      uk = EO(38012),
      qk = EO(1759),
      xk = EO(2382);
    const Nk = {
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
        icon: EO(4790).c,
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
      fV: {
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

    function Ik() {
      return Promise.all([EO.e(104), EO.e(176), EO.e(175), EO.e(171), EO.e(346)]).then((() => EO(44490))).then((OO => ({
        default: OO.LegacyShaderPackCategory
      })), (OO => (console.error("Failed to load the shader pack settings", OO), {
        default: Yk
      })))
    }

    function Yk() {
      const {
        t: OO
      } = (0, hO.B)();
      return (0, fO.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: OO("shaderPack:tabLoadFailed")
      })
    }
    var Xk = EO(803);
    const ak = /party\s*voice/i;
    let Ck = !1;

    function Pk(OO) {
      return Object.keys(OO).some((OO => OO.startsWith("__reactFiber$")))
    }
    const rk = ".LegacyMenuSideBarBody, .MenuSideBarSection";

    function Wk(OO) {
      var yO;
      return (null !== (yO = OO.textContent) && void 0 !== yO ? yO : "").replace(/\s+/g, " ").trim()
    }

    function Ak(OO) {
      for (const yO of function(OO) {
          const yO = new Set;
          for (const EO of OO.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) yO.add(EO);
          for (const EO of [OO, ...OO.querySelectorAll(rk)])
            for (const OO of EO.children) yO.add(OO);
          return [...yO]
        }(OO))
        if (!Pk(yO) || !yO.matches(rk) && ak.test(Wk(yO))) return yO;
      return null
    }

    function ek(OO) {
      return OO.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const Sk = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Mk(OO) {
      const yO = document.createTreeWalker(OO, NodeFilter.SHOW_TEXT, {
        acceptNode: OO => {
          var yO, EO;
          return Sk.has(null !== (yO = null === (EO = OO.parentElement) || void 0 === EO ? void 0 : EO.tagName.toUpperCase()) && void 0 !== yO ? yO : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let zO = yO.nextNode(); null !== zO; zO = yO.nextNode()) {
        var EO;
        const OO = (null !== (EO = zO.textContent) && void 0 !== EO ? EO : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== OO) {
          var kO, LO;
          return (null !== (kO = null === (LO = OO.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === LO ? void 0 : LO[0]) && void 0 !== kO ? kO : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function OL(OO, yO) {
      const EO = ek(yO).slice(0, 40) || "blank";
      return `${(ek(OO.toLowerCase())||"none").slice(0,Math.max(23,Xk.lb-1-EO.length))}:${EO}`.slice(0, Xk.lb)
    }
    var yL = EO(37701),
      EL = (EO(38035), EO(37696)),
      kL = EO(1986),
      LL = EO(4740),
      zL = EO(38037),
      nL = EO(38039),
      dL = EO(38048),
      BL = EO(38056);

    function HL(OO, yO, EO) {
      return OO.attachmentsRefused && yO > 0 ? "feedback:sentWithoutAttachments" : OO.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : nL.w[EO]
    }

    function QL(OO) {
      let {
        shown: yO,
        onSent: EO
      } = OO;
      const {
        t: LO
      } = (0, hO.B)(), {
        gameState: dO
      } = (0, zO.r)(["gameState"]), BO = (0, EL.o)(), [HO] = (0, kO.useState)(zL.f), {
        opened: QO
      } = HO, [VO, tO] = (0, kO.useState)(QO.kind), [gO, wO] = (0, kO.useState)(QO.categories), [bO, DO] = (0, kO.useState)(QO.severities), [UO, RO] = (0, kO.useState)(QO.text), [KO, cO] = (0, kO.useState)(QO.game), [FO, GO] = (0, kO.useState)([]), [ZO, vO] = (0, kO.useState)(!1), [JO, pO] = (0, kO.useState)(null), [mO, jO] = (0, kO.useState)(0), sO = (0, kO.useRef)(!0), oO = (0, kO.useRef)(yO);
      oO.current = yO;
      const iO = (0, kO.useRef)(!1),
        lO = (0, kO.useRef)(QO);
      lO.current = {
        kind: VO,
        categories: gO,
        severities: bO,
        text: UO,
        game: KO
      }, (0, kO.useEffect)((() => () => {
        sO.current = !1, iO.current || (0, zL.j)(lO.current, HO)
      }), [HO]);
      const TO = "bug" === VO,
        uO = gO[VO],
        qO = bO[VO],
        xO = UO.trim(),
        NO = xO.length >= BO.minTextLength,
        IO = null !== uO && NO && !ZO,
        YO = "inGame" !== dO,
        XO = (0, dL.d)(),
        aO = (0, nL.p)(BO),
        CO = async () => {
          if (null === uO || !IO) return;
          vO(!0), pO(null);
          const OO = KO.trim(),
            yO = {
              kind: VO,
              category: uO,
              ...null === qO ? {} : {
                severity: qO
              },
              text: xO,
              files: FO,
              ...YO && "" !== OO ? {
                game: OO
              } : {}
            },
            kO = lO.current;
          let LO;
          iO.current = !0, (0, zL.l)(kO, HO.owner);
          try {
            LO = await (0, EL.y)(yO)
          } catch (nO) {
            console.warn("The feedback form's report threw", nO), LO = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === LO.ok) return (0, zL.c)(kO), kL.k.showMessage({
            translationKey: HL(LO, FO.length, VO)
          }), void EO();
          if (!sO.current || !oO.current) {
            const OO = "disabled" === LO.reason ? "feedback:disabled" : (0, zL.d)(kO) ? "feedback:failedKept" : "feedback:failed";
            kL.k.showMessage({
              translationKey: OO
            })
          }
          if (!sO.current) return;
          const zO = function(OO, yO) {
            switch (OO.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return (0, nL.s)(OO.refusal, yO);
              default:
                return "feedback:failed"
            }
          }(LO, BO);
          iO.current = !1, vO(!1), pO(zO)
        }, PO = TO ? EL.g.map((OO => ({
          value: OO,
          label: LO(nL.d[OO])
        }))) : EL.j.map((OO => ({
          value: OO,
          label: LO(nL.l[OO])
        })));
      return (0, fO.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, fO.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: ZO,
          children: (0, fO.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, fO.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, fO.jsx)(LL.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: LO("feedback:title"),
                options: EL.l.map((OO => ({
                  value: OO,
                  label: LO(nL.o[OO])
                }))),
                value: VO,
                onChange: tO
              })
            }), (0, fO.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, fO.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: LO("feedback:type")
              }), (0, fO.jsx)(RE.c, {
                options: PO,
                value: null !== uO && void 0 !== uO ? uO : "",
                placeholder: LO("feedback:chooseType"),
                disabled: ZO,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: OO => {
                  if (TO && "social" === OO.value) return jO(mO + 1), void(0, BL.d)(dO);
                  wO(TO ? {
                    ...gO,
                    bug: OO.value
                  } : {
                    ...gO,
                    feedback: OO.value
                  })
                }
              }, `${VO}-${mO}`)]
            }), (0, fO.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, fO.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: LO(nL.C[VO])
              }), (0, fO.jsx)(LL.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: LO(nL.C[VO]),
                options: EL.q.map((OO => ({
                  value: OO,
                  label: LO(nL.y[VO][OO])
                }))),
                value: qO,
                onChange: OO => {
                  DO({
                    ...bO,
                    [VO]: OO
                  })
                }
              })]
            }), YO && (0, fO.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, fO.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: LO("general:game")
              }), (0, fO.jsx)(wy.d, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: QO.game,
                placeholderText: LO("feedback:gamePlaceholder"),
                ariaLabel: LO("feedback:gamePlaceholder"),
                onValueChange: cO
              })]
            }), (0, fO.jsx)(wy.d, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: BO.maxTextLength,
              defaultValue: QO.text,
              placeholderText: LO(nL.h[VO]),
              ariaLabel: LO(nL.h[VO]),
              onValueChange: RO
            }), (0, fO.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, fO.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!NO && LO("feedback:tooShort", aO), NO && null === uO && LO("feedback:chooseTypeToSend")]
              }), (0, fO.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${UO.length} / ${BO.maxTextLength}`
              })]
            }), XO && (0, fO.jsx)(dL.c, {
              files: FO,
              onChange: GO,
              limits: BO,
              disabled: ZO
            }), TO && (0, fO.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: LO("feedback:playerReportNote")
            })]
          })
        }), null !== JO && (0, fO.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: LO(JO, aO)
        }), (0, fO.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, fO.jsx)(nO.d, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              CO()
            },
            disabled: !IO,
            loading: ZO,
            children: LO("feedback:send")
          })
        })]
      })
    }

    function hL(OO) {
      let {
        showing: yO
      } = OO;
      const [EO, LO] = (0, kO.useState)(0);
      return (0, kO.useEffect)((() => {
        yO && (0, yL.b)()
      }), [yO]), (0, fO.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, fO.jsx)(QL, {
          shown: yO,
          onSent: () => {
            LO((OO => OO + 1))
          }
        }, EO)
      })
    }
    var VL = EO(37688);
    const tL = (0, kO.lazy)((() => EO.e(339).then((() => EO(43385))).then((OO => ({
        default: OO.BloxdInformation
      }))))),
      gL = (0, kO.lazy)(Ik);

    function wL(OO) {
      return OO ? "general" : "account"
    }
    const bL = new Map,
      DL = (0, kO.memo)((function(OO) {
        let {
          show: yO,
          setBeforeResumeCallback: EO
        } = OO;
        (0, hy.c)();
        const {
          gameState: LO,
          openSettingsCategory: dO
        } = (0, zO.r)(["gameState", "openSettingsCategory"]), {
          userContext: BO
        } = (0, uO.d)(), {
          t: HO
        } = (0, hO.B)(), QO = (0, By.d)(), tO = (0, VL.d)(), gO = (0, Qy.k)("minChunkAddDist"), bO = "inGame" === LO, [DO, UO] = (0, kO.useState)(wL(bO)), [RO, cO] = (0, kO.useState)(null), [FO, GO] = (0, kO.useState)([]), ZO = (0, kO.useRef)(function() {
          const OO = new Date,
            yO = 6 * (OO.getMonth() + OO.getDate()) % wO.x.length;
          return [...wO.x, ...wO.x].slice(yO, yO + 6)
        }()), vO = (0, kO.useRef)(null), JO = (0, kO.useRef)(null), pO = (0, qk.k)(lk.f, (0, lk.d)()), mO = Object.keys(Nk).filter((OO => {
          switch (OO) {
            case "replayViewer":
              return bO;
            case "developerTools":
              return (0, Hy.e)(BO);
            case "texturePack":
              return TO.featureFlags.settings.canChangeTexturePack;
            case "fV":
              return TO.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return TO.featureFlags.useSocialFeatures || null !== BO.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== VO.siteUsed;
            case "controller":
              return TO.featureFlags.useControllerSupport && (pO || "controller" === DO);
            case "feedback":
              return tO;
            default:
              return !0
          }
        }));
        (0, qk.g)("toggleFullCoordinateOverlay", (() => {
          const OO = (0, rE.f)("showCoordinates") && (0, rE.f)("showChunkCoordinates") && (0, rE.f)("showFPS");
          (0, rE.l)("showCoordinates", !OO), (0, rE.l)("showChunkCoordinates", !OO), (0, rE.l)("showFPS", !OO), QO()
        })), (0, qk.g)("updatedChunkLoadDist", (() => {
          QO()
        })), (0, kO.useEffect)((() => {
          if (cO(null), null === zO.e.get("openSettingsCategory")) {
            const OO = (0, jO.k)() ? bL.get(bO) : void 0;
            UO(OO && mO.includes(OO) ? OO : wL(bO))
          }
        }), [yO]), (0, kO.useEffect)((() => {
          if (yO && JO.current) return function(OO) {
            if (Ck) return () => {};
            let yO = null,
              EO = null;
            const kO = () => {
                var OO;
                null !== EO && (clearTimeout(EO), EO = null), null === (OO = yO) || void 0 === OO || OO.disconnect(), yO = null
              },
              LO = () => {
                const yO = Ak(OO);
                null !== yO && (Ck = !0, kO(), (0, CO.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: OL(window.location.hostname, Mk(yO))
                }))
              };
            return EO = setTimeout((() => {
              EO = null, LO(), Ck || (yO = new MutationObserver(LO), yO.observe(OO, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), kO
          }(JO.current)
        }), [yO]), (0, kO.useEffect)((() => {
          null !== dO && (UO(dO), bL.set(bO, dO), zO.e.set({
            openSettingsCategory: null
          }))
        }), [dO, bO]), (0, kO.useLayoutEffect)((() => {
          vO.current && (vO.current.scrollTop = 0)
        }), [DO, yO]), (0, kO.useEffect)((() => {
          "updateLog" === DO && (0, gy.c)().then(GO)
        }), [DO]), (0, kO.useEffect)((() => {
          if ((0, XE.C)(gO)) return;
          const [OO, yO] = (0, Ek.g)(), [EO, kO] = (0, uE.c)(gO), LO = (0, xk.c)(gO[0], OO, EO), zO = (0, xk.c)(gO[1], yO, kO);
          Vy.gameBridge.send("setChunkAddDistance", {
            horizontal: LO,
            vertical: zO
          })
        }), [gO]);
        const sO = (0, kO.useCallback)((async () => {
          RO && (await RO(), cO(null))
        }), [RO]);

        function oO() {
          ky.c.close()
        }
        return (0, kO.useEffect)((() => {
          EO((() => sO))
        }), [sO, EO]), (0, fO.jsxs)("div", {
          className: "LegacySettingsMenu Menu",
          style: yO ? {} : {
            display: "none"
          },
          children: [(0, fO.jsx)(dy, {
            columnRef: JO,
            shown: yO,
            items: mO.map((OO => {
              const yO = Nk[OO].icon;
              return {
                id: OO,
                faIcon: "string" === typeof yO ? yO : void 0,
                iconElement: "string" === typeof yO ? void 0 : (0, fO.jsx)(yO, {}),
                title: HO(Nk[OO].displayName),
                redDot: !1
              }
            })),
            selectedItemId: DO,
            onClick: OO => {
              !async function(OO) {
                await sO(), UO(OO), bL.set(bO, OO)
              }(OO)
            }
          }), (0, fO.jsxs)("div", {
            ref: vO,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === DO && (0, fO.jsx)(bE, {
              showing: yO,
              inGame: bO
            }), "general" === DO && (0, fO.jsx)(ZE, {
              inGame: bO
            }), "audio" === DO && (0, fO.jsx)(vE, {}), "notifications" === DO && (0, fO.jsx)(TE, {}), "graphics" === DO && (0, fO.jsx)(yk, {
              minChunkAddDist: null !== gO && void 0 !== gO ? gO : [2, 2],
              getValue: rE.f,
              onChange: rE.l,
              setApplySettingsCallback: cO
            }), "controls" === DO && (0, fO.jsx)(ck, {}), "crosshair" === DO && (0, fO.jsx)(ik, {
              showing: yO
            }), "controller" === DO && TO.featureFlags.useControllerSupport && (0, fO.jsx)(Hk.b, {}), TO.featureFlags.settings.canChangeTexturePack && "texturePack" === DO && (0, fO.jsx)(Tk.e, {}), TO.featureFlags.settings.canUseShaderPacks && "fV" === DO && (0, fO.jsx)(kO.Suspense, {
              fallback: null,
              children: (0, fO.jsx)(gL, {
                setApplySettingsCallback: cO
              })
            }), "updateLog" === DO && (0, fO.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, fO.jsx)("div", {
                className: "UpdateLogsContainer",
                children: FO.map(((OO, yO) => (0, fO.jsx)(ty.e, {
                  updateLog: OO,
                  index: yO,
                  close: oO
                }, yO)))
              })
            }), "information" === DO && (0, fO.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, fO.jsx)(kO.Suspense, {
                fallback: null,
                children: (0, fO.jsx)(tL, {})
              })
            }), "alternativeDomains" === DO && (0, fO.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, fO.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: HO("settingsMenu:unblockedDomainsDescription")
              }), (0, fO.jsx)("div", {
                className: "AlternativeDomainsList",
                children: ZO.current.map((OO => (0, fO.jsxs)(nO.d, {
                  onClick: () => {
                    window.open(`https://${OO}`)
                  },
                  children: [(0, fO.jsx)(KO.c, {
                    name: "arrow-up-right-from-square"
                  }), " ", OO]
                }, OO)))
              })]
            }), "replayViewer" === DO && (0, fO.jsx)(uk.d, {}), "developerTools" === DO && (0, fO.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, fO.jsx)(Ky, {
                setApplySettingsCallback: cO
              })
            }), "feedback" === DO && (0, fO.jsx)(hL, {
              showing: yO
            }), null !== RO && (0, fO.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, fO.jsx)(nO.d, {
                className: "SettingsMenuRightFooterButton",
                onClick: sO,
                children: HO("general:apply")
              })
            })]
          })]
        })
      }));
    var UL = EO(4614),
      RL = EO(3074);
    const KL = (0, kO.lazy)((() => (0, UL.c)((OO => OO.loadCharacterCustomisationUI()), (OO => OO.CharacterCustomisationUI))));

    function cL(OO) {
      var yO, EO, LO;
      let {
        show: zO
      } = OO;
      const {
        userContext: nO
      } = (0, uO.d)(), dO = (0, iO.usePurchasesAllowed)(), BO = (0, kO.useRef)(null);
      var HO, QO;
      nO !== Fy.NULL_USER_CONTEXT && (null === (yO = BO.current) || void 0 === yO ? void 0 : yO.whamm) !== nO.whamm && (BO.current = {
        whamm: nO.whamm,
        mountKey: (null !== (HO = null === (QO = BO.current) || void 0 === QO ? void 0 : QO.mountKey) && void 0 !== HO ? HO : -1) + 1
      });
      const [hO, VO] = (0, kO.useState)("characters"), [tO, gO] = (0, kO.useState)({
        tab: "characters",
        seq: 0
      }), bO = OO => {
        gO((yO => ({
          tab: OO,
          seq: yO.seq + 1
        })))
      };
      (0, qk.g)("openCustomisationTab", bO);
      const DO = null !== (0, Ey.j)(),
        UO = nO.getOwnedCosmeticPacks(),
        RO = wO.Db.filter((OO => "pet" === OO || "aura" === OO || "hands" === OO || "walk" === OO ? DO || (0, RL.k)(OO).some((yO => yO !== `${OO}_none` && (0, RL.z)(OO, yO, UO))) : "cape" !== OO && "nameColour" !== OO || ((0, ly.d)(nO.getPlayerRanks()) || dO || "cape" === OO && (0, RL.k)(OO).some((yO => !(0, RL.r)(OO, yO) && (0, RL.z)(OO, yO, UO)))))).join(),
        KO = (0, kO.useMemo)((() => RO.split(",")), [RO]);
      if (!zO) return null;
      const cO = KO.map((OO => ({
        id: OO,
        faIcon: wO.C[OO],
        title: wO.F[OO],
        redDot: !1
      })));
      return (0, fO.jsxs)("div", {
        className: "Menu LegacyCharCustomisation",
        children: [(0, fO.jsx)(dy, {
          items: cO,
          selectedItemId: hO,
          onClick: OO => {
            bO(OO)
          }
        }), (0, fO.jsx)("div", {
          className: "MenuBody",
          children: (0, fO.jsx)(kO.Suspense, {
            fallback: (0, fO.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, fO.jsx)(by.d, {})
            }),
            children: (0, fO.jsx)(KL, {
              sections: KO,
              jump: tO,
              onSectionShown: VO
            }, null !== (EO = null === (LO = BO.current) || void 0 === LO ? void 0 : LO.mountKey) && void 0 !== EO ? EO : 0)
          })
        })]
      })
    }
    var FL = EO(38151),
      fL = EO(4096);
    const GL = (0, kO.lazy)((() => Promise.resolve().then((() => EO(6736))).then((OO => OO.inGameUiLoaded().then((() => EO.e(141).then((() => EO(44492))).then((OO => ({
        default: OO.LegacyLobbyLeaderboard
      }))))))))),
      ZL = (0, kO.lazy)((() => Promise.all([EO.e(312), EO.e(342), EO.e(347)]).then((() => EO(44499))).then((OO => ({
        default: OO.LegacyLobbyManageView
      })))));

    function vL(OO) {
      let {
        show: yO
      } = OO;
      return yO ? (0, fO.jsx)(JL, {}) : null
    }

    function JL() {
      const OO = (0, fL.e)();
      return (0, fO.jsxs)(fO.Fragment, {
        children: [(0, fO.jsx)(FL.b, {}), (0, fO.jsxs)(kO.Suspense, {
          fallback: (0, fO.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, fO.jsx)(by.d, {})
          }),
          children: [OO && (0, fO.jsx)(ZL, {
            leaderboard: (0, fO.jsx)(GL, {})
          }), !OO && (0, fO.jsx)(GL, {})]
        })]
      })
    }
    EO(4413), EO(38184);
    var pL = EO(1868),
      mL = EO(3998),
      jL = EO(4449),
      sL = EO(4462),
      oL = EO(4374),
      iL = EO(1770),
      lL = EO(4579),
      TL = EO(4455),
      uL = EO(4745),
      qL = EO(3104),
      xL = EO(4899),
      NL = EO(3099),
      IL = EO(38190),
      YL = EO(2998),
      XL = EO(4892),
      aL = EO(4907),
      CL = EO(4869),
      PL = EO(38199),
      rL = EO(38249),
      WL = EO(4594),
      AL = EO(38254),
      eL = EO(4331),
      SL = EO(38264),
      ML = EO(38273);
    const Oz = {
        kind: "board"
      },
      yz = {
        display: "none"
      };
    let Ez = !1;
    (0, JO.x)(sL.prefetchBillingOfferings);
    const kz = (0, kO.memo)((function(OO) {
      var yO;
      let {
        show: EO
      } = OO;
      const {
        t: LO
      } = (0, hO.B)(), {
        userContext: nO
      } = (0, uO.d)(), dO = (0, iO.usePurchasesAllowed)(), BO = nO !== Fy.NULL_USER_CONTEXT, HO = (0, xL.n)(nO, EO), [QO, VO] = (0, hy.c)(), {
        page: tO,
        urlMode: gO,
        goTo: wO
      } = (0, NL.g)(), bO = function(OO) {
        return "superRank" === OO.kind ? "superRank" : "pack" === OO.kind ? OO.pack : null
      }(tO), {
        gameState: DO
      } = (0, zO.r)(["gameState"]), UO = null !== (0, Ly.u)((0, ky.h)()), KO = "landingPage" === DO;
      (0, IL.d)(EO && UO && KO, "pack" === tO.kind), (0, Yy.f)(EO), (0, kO.useEffect)((() => {
        UO && (0, sL.prefetchBillingOfferings)()
      }), [UO]), (0, kO.useEffect)((() => {
        UO && !EO && KO && (0, YL.A)()
      }), [UO, EO, KO]);
      const [cO, FO] = (0, kO.useState)(0), [GO, ZO] = (0, kO.useState)(null), [vO, pO] = (0, kO.useState)(null), [mO, jO] = (0, kO.useState)(null), [sO, oO] = (0, kO.useState)(null), [lO, TO] = (0, kO.useState)(0), qO = (0, kO.useRef)(null), xO = (0, kO.useRef)(null), [NO, IO] = (0, kO.useState)(!1), YO = (0, kO.useRef)(null), XO = (0, kO.useRef)(null), aO = (0, kO.useRef)(null), PO = (0, kO.useRef)(!1), rO = (0, JO.I)(), WO = (0, kO.useRef)(0);

      function AO() {
        FO((OO => OO + 1))
      }(0, kO.useEffect)((() => {
        if (EO) {
          if (Ez = !0, (0, JO.q)(), rO && rO.seq !== WO.current) {
            var OO;
            WO.current = rO.seq, "loginResume" !== rO.source && (0, JO.D)();
            const yO = (0, JO.e)(rO);
            gO || wO(yO), oO(null !== (OO = rO.highlight) && void 0 !== OO ? OO : null);
            const EO = "newPlayerDeal" === rO.source || "loginResume" === rO.source && void 0 !== rO.highlight && (0, eL.f)(nO).includes(rO.highlight);
            TO((OO => EO ? OO + 1 : 0)), pO(null), "gift" === rO.mode && rO.giftRecipientName ? HO.choose(rO.giftRecipientName, "prefilled") : HO.clear(), "gift" !== rO.mode || rO.giftRecipientName || AO()
          }
        } else TO(0)
      }), [EO, rO]), (0, JO.F)(EO, rO, (OO => {
        (0, CO.reportAnalyticsClick)({
          id: "store.open",
          value: OO
        })
      }));
      const eO = (0, eL.N)(),
        SO = null !== sO && null === eO && null === (0, eL.j)((0, eL.c)(nO)) && (0, eL.f)(nO).includes(sO);
      (0, kO.useEffect)((() => {
        if (!sO) return;
        const OO = setTimeout((() => {
          oO(null)
        }), SO ? 15e3 : 4e3);
        return () => {
          clearTimeout(OO)
        }
      }), [sO, SO]), (0, kO.useLayoutEffect)((() => {
        if (!EO) return XO.current = null, void(aO.current = null);
        var OO, yO;
        if (bO) return XO.current = bO, void(null === (OO = xO.current) || void 0 === OO || null === (yO = OO.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === yO || yO.focus());
        const kO = qO.current;
        if (kO && XO.current) {
          const OO = aO.current;
          null !== OO && (kO.scrollTop = OO);
          const yO = kO.querySelector(`[data-store-item="${XO.current}"]`);
          if (yO) {
            const EO = yO.getBoundingClientRect(),
              LO = kO.getBoundingClientRect();
            yO.focus({
              preventScroll: null !== OO && EO.bottom > LO.top && EO.top < LO.bottom
            })
          }
          XO.current = null
        }
      }), [bO, EO]), (0, kO.useEffect)((() => {
        pO(null)
      }), [HO.query, bO]), (0, kO.useEffect)((() => {
        if (!mO) return;
        const OO = setTimeout((() => {
          jO(null)
        }), 8e3);
        return () => {
          clearTimeout(OO)
        }
      }), [mO]);
      const MO = nO.superRankInfo,
        Oy = nO.getOwnedCosmeticPacks(),
        yy = (0, qL.p)(HO.query),
        Ey = (0, qL.g)({
          mode: yy,
          playerKnown: BO,
          superRankInfo: MO,
          soldTierId: (0, Ty.t)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: Oy,
          packs: pL.p,
          recipient: HO.recipient
        }),
        zy = nO.isLoggedIn();
      (0, kO.useEffect)((() => {
        if (!zy || !EO) return;
        const OO = (0, eL.f)(nO),
          yO = (0, JO.D)((yO => !0 !== yO.newPlayerDeal && !OO.includes(yO.item))),
          kO = yO && (0, qL.l)(yO, pL.p);
        yO && kO && ((0, CO.reportAnalyticsClick)({
          id: "store.login_resume",
          value: yO.item
        }), (0, JO.r)(kO))
      }), [zy, EO]);
      const ny = EO && "gift" === yy,
        dy = (0, kO.useRef)(ny);
      dy.current = ny;
      const By = "none" !== HO.recipient.status,
        Hy = (0, kO.useRef)(!1);
      (0, kO.useEffect)((() => {
        ny ? By && !Hy.current && (Hy.current = !0, (0, ML.b)((() => dy.current))) : Hy.current = !1
      }), [ny, By]);
      const Qy = (0, qL.s)({
        superRankDaysLeft: Ey.superRankDaysLeft,
        openedThisSession: Ez || EO,
        seenNewItems: (0, JO.p)()
      });
      (0, kO.useEffect)((() => {
        (0, JO.A)(Qy)
      }), [Qy]);
      const Vy = "self" === yy,
        ty = (0, AL.e)(EO, EO && Vy && "board" === tO.kind);
      if (!EO || !dO) return NO && IO(!1), null;
      const gy = VO > QO && QO <= 700,
        wy = !gy && VO <= 420,
        by = "gift" === yy ? (0, qL.k)(HO.recipient) : null,
        Dy = null !== GO,
        Uy = "gift" === yy ? {
          name: by,
          cosmetics: HO.recipientCosmetics,
          gift: !0
        } : {
          name: BO && nO.getPlayerName() || null,
          cosmetics: nO.getPlayerCosmetics(),
          gift: !1
        };

      function Ry(OO, yO) {
        (0, CO.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${yO?"gift":"self"}:${OO}`
        }), yO && (HO.recordGift(yO.name, OO), Ky(yO))
      }

      function Ky(OO) {
        (0, xL.k)({
          name: OO.name,
          cosmetics: OO.cosmetics
        }), wO(Oz), jO((yO => {
          var EO;
          return {
            name: OO.name,
            seq: (null !== (EO = null === yO || void 0 === yO ? void 0 : yO.seq) && void 0 !== EO ? EO : 0) + 1
          }
        }))
      }
      async function cy(OO) {
        var yO, EO;
        if (PO.current) return;
        pO(null), oO(null);
        const kO = "gift" === yy ? {
          name: (0, qL.k)(HO.recipient),
          cosmetics: HO.recipientCosmetics
        } : null;
        if (kO && !kO.name) return void AO();
        const LO = "superRank" === OO ? (0, Ty.t)(Date.now()).id : (0, mL.e)(OO),
          zO = (0, JO.m)();
        PO.current = !0;
        const nO = await (0, TL.i)(LO, null !== (yO = null === kO || void 0 === kO ? void 0 : kO.name) && void 0 !== yO ? yO : null, vy.e, zO);
        if (PO.current = !1, !nO) return;
        ZO(OO);
        const dO = await oL.premiumCurrencyWalletStore.purchase(LO, null !== (EO = null === kO || void 0 === kO ? void 0 : kO.name) && void 0 !== EO ? EO : null, nO, zO);
        if (ZO(null), dO) return dO === jL.b.rankTierNotSold && (0, Yy.c)(LO), void pO(dO);
        Ry(OO, kO), kO ? (0, uL.g)(nO) : (0, WL.b)(LO)
      }
      const fy = RO()("Store LegacyStore", {
        StoreGift: "gift" === yy,
        StorePortrait: gy,
        StoreCompact: wy
      });
      let Gy = null;
      if ("pack" === tO.kind) {
        const OO = tO.pack,
          yO = Ey.packs.find((yO => yO.pack === OO)),
          EO = "error" === HO.recipient.status ? HO.recipient.error : null,
          kO = null !== vO && void 0 !== vO ? vO : EO;
        Gy = (0, fO.jsx)("div", {
          ref: xO,
          className: "CosmeticShopContainer LegacyCosmeticShopContainer",
          children: (0, fO.jsx)(lL.b, {
            pack: OO,
            onBack: () => {
              wO(Oz)
            },
            onPurchased: () => {
              Ry(OO, null)
            },
            giftCta: yO && (0, fO.jsx)(CL.g, {
              state: "gift" === yy ? yO.state : "needsRecipient",
              item: OO,
              price: (Zy = OO, "superRank" === Zy ? (0, Ty.t)(Date.now()).price : (0, mL.h)(Zy)),
              busy: Dy,
              onAct: () => {
                cy(OO)
              },
              onNeedRecipient: () => {
                YO.current ? YO.current.focus() : (wO(Oz), AO())
              },
              highlight: sO === OO
            }),
            giftNote: kO && LO(kO),
            recipientInput: (0, fO.jsx)(aL.d, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: LO("socialBar:enterPlayerName"),
              giftRecipient: HO,
              inputRef: YO,
              text: HO.query
            }),
            onBuyForYourself: HO.clear,
            ownedPacks: Oy,
            startAsGift: "gift" === yy,
            highlightCta: sO === OO
          }, OO)
        })
      }
      var Zy;
      "superRank" === tO.kind && null !== Ey.superRank && (Gy = (0, fO.jsx)("div", {
        ref: xO,
        className: RO()(fy, "StoreDetailView"),
        children: (0, fO.jsx)(rL.e, {
          state: Ey.superRank.state,
          daysLeft: Ey.superRankDaysLeft,
          wearer: Uy,
          mode: yy,
          giftName: by,
          busy: Dy,
          highlight: "superRank" === sO,
          purchaseError: vO,
          onBack: () => {
            wO(Oz)
          },
          onChooseRecipient: () => {
            wO(Oz), AO()
          },
          onAct: () => {
            cy("superRank")
          }
        })
      }));
      const Jy = null === Gy;
      return Jy && !NO && IO(!0), Jy || NO ? (0, fO.jsxs)(fO.Fragment, {
        children: [Gy, (0, fO.jsxs)("div", {
          ref: qO,
          className: fy,
          style: Jy ? void 0 : yz,
          onScroll: OO => {
            Jy && (aO.current = OO.currentTarget.scrollTop)
          },
          children: [(0, fO.jsx)("div", {
            className: "StoreTopRow",
            children: (0, fO.jsx)(XL.e, {
              selfName: BO ? nO.getPlayerName() : "",
              giftRecipient: HO,
              suggestionsVersion: null !== (yO = null === mO || void 0 === mO ? void 0 : mO.seq) && void 0 !== yO ? yO : 0,
              pulseSignal: Jy ? cO : 0,
              disabled: Dy || !BO
            })
          }), mO && (0, fO.jsxs)(ry.b, {
            level: 3,
            className: "StoreNotice StoreNoticeGiftSent",
            onClick: () => {
              jO(null)
            },
            children: [(0, fO.jsx)(iL.c, {
              showSignal: mO.seq
            }), qL.c, " ", LO("store:giftSent", {
              name: mO.name
            })]
          }, mO.seq), !mO && vO && (0, fO.jsx)("div", {
            className: "StoreNotice StoreNoticeError",
            children: LO(vO)
          }), Vy && ty.claimFailed, (0, fO.jsx)(PL.d, {
            layout: Ey,
            hidden: !Jy,
            mountAtOnce: null !== XO.current,
            bundleGift: "gift" === yy ? {
              recipientName: by,
              lookingUp: "pending" === HO.recipient.status,
              busy: Dy,
              onNeedRecipient: AO,
              onSent: OO => {
                (0, CO.reportAnalyticsClick)({
                  id: "store.purchase_done",
                  value: "gift:superGems"
                }), Ky({
                  name: OO,
                  cosmetics: HO.recipientCosmetics
                })
              }
            } : null,
            superRankTotalDays: (0, qL.u)(MO),
            busy: Dy,
            highlightItem: sO,
            onOpen: function(OO) {
              (0, CO.reportAnalyticsClick)({
                id: "store.item_open",
                value: OO
              }), wO((0, JO.i)(OO))
            },
            onAct: cy,
            onNeedRecipient: AO,
            dailyDropTile: Vy && ty.tile,
            rankWearer: Uy,
            portrait: gy,
            dealBanner: "self" === yy && null !== eO && (0, fO.jsx)(SL.e, {
              view: eO,
              highlight: sO,
              scrollSignal: lO,
              onScrolledIntoView: () => {
                TO(0)
              }
            })
          }), ty.reveal]
        })]
      }) : Gy
    }));
    var Lz = EO(38262);

    function zz(OO) {
      let {
        show: yO
      } = OO;
      const EO = (0, AL.e)(yO, yO);
      return (0, JO.F)(yO && EO.shown, (0, JO.I)(), (OO => {
        (0, eO.o)("daily_drop.store_only_open", OO)
      })), yO && EO.shown ? (0, fO.jsxs)("div", {
        className: "Store LegacyStore StoreDailyDropOnly",
        children: [EO.claimFailed, EO.tile && (0, fO.jsxs)("div", {
          className: "StoreDailyDropOnlyTile",
          children: [EO.tile, (0, fO.jsx)(Lz.d, {})]
        }), EO.reveal]
      }) : null
    }
    var nz = EO(1973),
      dz = EO(1643),
      Bz = EO(5004),
      Hz = EO(5148),
      Qz = EO(5008),
      hz = EO(5173),
      Vz = EO(5161),
      tz = EO(5197),
      gz = EO(5032),
      wz = EO(5155),
      bz = EO(5245);

    function Dz() {
      const {
        t: OO
      } = (0, hO.B)(), {
        state: yO
      } = (0, gz.h)(), EO = (0, tz.n)("loaded" === yO.status ? yO.recentPlayers : []), kO = (0, tz.o)(), LO = "loaded" === yO.status && 0 === EO.length;
      return (0, fO.jsxs)(bz.e, {
        className: RO()("SocialMenuBox SocialMenuRecentPlayers", {
          SocialMenuBoxEmpty: LO
        }),
        children: [(0, fO.jsx)(Vz.i, {
          label: OO("recentPlayers:title"),
          meta: "loaded" === yO.status ? EO.length : void 0
        }), "loading" === yO.status && (0, fO.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, fO.jsx)(by.d, {})
        }), "error" === yO.status && (0, fO.jsx)("div", {
          className: "SocialMenuEmpty",
          children: OO("recentPlayers:loadFailed")
        }), LO && (0, fO.jsx)("div", {
          className: "SocialMenuEmpty",
          children: OO("recentPlayers:empty")
        }), EO.length > 0 && (0, fO.jsx)("div", {
          className: "PlayerRows",
          children: (0, fO.jsx)(wz.b, {
            lazyLoadedClassName: "SocialMenuRecentPlayersLazy",
            observerUpdateDeps: [EO],
            children: EO.map(((OO, yO) => (0, fO.jsx)(tz.f, {
              recentPlayer: OO,
              now: kO,
              zIndex: EO.length - yO,
              source: "recently_played"
            }, OO.preview.name)))
          })
        })]
      })
    }
    var Uz = EO(4016),
      Rz = EO(2823),
      Kz = EO(2919),
      cz = EO(2510),
      Fz = EO(5135),
      fz = EO(5127),
      Gz = EO(2973),
      Zz = EO(1168),
      vz = EO(1079);

    function Jz(OO) {
      let {
        friends: yO,
        loading: EO,
        followsLeader: kO,
        showHiddenLocationWarning: LO
      } = OO;
      const {
        t: zO
      } = (0, hO.B)(), {
        userContext: nO
      } = (0, uO.d)();
      return (0, fO.jsxs)(bz.e, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [LO && (0, fO.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, fO.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, fO.jsx)(KO.c, {
              name: "info-circle"
            })
          }), (0, fO.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: zO("socialBar:locationIsHidden")
          })]
        }), (0, fO.jsx)(Vz.i, {
          label: (0, fO.jsxs)(fO.Fragment, {
            children: [(0, fO.jsx)(KO.c, {
              name: cz.c
            }), " ", zO("socialBar:friends")]
          }),
          meta: (0, fO.jsxs)(fO.Fragment, {
            children: [yO.length, yO.length >= (0, Wy.b)(nO.getPlayerRanks()) && (0, fO.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: zO("socialBar:limitReached")
            })]
          })
        }), EO && (0, fO.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, fO.jsx)(by.d, {})
        }), !EO && 0 === yO.length && (0, fO.jsx)("div", {
          className: "SocialMenuEmpty",
          children: zO("socialBar:noFriends")
        }), !EO && yO.length > 0 && (0, fO.jsx)("div", {
          className: "PlayerRows",
          children: (0, fO.jsx)(wz.b, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [yO],
            children: yO.map(((OO, EO) => (0, fO.jsx)(Qz.f, {
              playerSocialPreview: OO,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: OO => {
                nz.e.removeFriendFromState(OO)
              },
              zIndex: yO.length - EO,
              children: (0, fO.jsx)(Qz.d, {
                friend: OO,
                followsLeader: kO,
                analyticsSurface: "social_menu"
              })
            }, `${OO.name}_${OO.isError}`)))
          })
        })]
      })
    }

    function pz(OO) {
      let {
        show: yO
      } = OO;
      return yO ? (0, fO.jsx)(mz, {}) : null
    }

    function mz() {
      const {
        t: OO
      } = (0, hO.B)(), {
        followsLeader: yO,
        partyInformation: EO
      } = (0, qO.i)(), {
        loading: LO,
        friends: dO,
        requests: BO,
        invites: HO,
        sameNetwork: QO
      } = (0, nz.l)(), {
        hideSocialLocationFrom: VO
      } = (0, zO.r)(["hideSocialLocationFrom"]), tO = Zz.l && (0, Wy.n)(VO), [gO, wO] = (0, kO.useState)(Gz.n);
      (0, kO.useEffect)((() => {
        (0, Gz.b)()
      }), []);
      const bO = BO.map((OO => OO.name)),
        {
          state: DO,
          recentRequesters: UO
        } = (0, gz.h)(),
        cO = new Map([...("loaded" === DO.status ? DO.recentPlayers : []).map((OO => [OO.preview.name, OO])), ...UO.map((OO => [OO.name, OO]))]),
        GO = (0, vz.i)("(min-width: 600px) and (orientation: landscape)") && (0, FO.i)() && !(0, IO.c)(),
        ZO = (0, fO.jsxs)(fO.Fragment, {
          children: [(0, fO.jsxs)(bz.e, {
            className: "SocialMenuBox SocialMenuParty",
            children: [(0, fO.jsx)(Vz.i, {
              label: OO("socialBar:party")
            }), (0, fO.jsx)(Bz.e, {}), !(0, IO.c)() && (0, fO.jsx)(Hz.e, {
              title: OO("socialBar:inviteFriendsToParty"),
              players: (0, Hz.i)(dO, EO),
              areFriends: !0,
              surface: "party_box",
              shownBeforeMore: 3
            })]
          }), Zz.l && !LO && QO.length > 0 && (0, fO.jsxs)(bz.e, {
            className: "SocialMenuBox SocialMenuSameNetwork",
            children: [(0, fO.jsx)(Vz.i, {
              label: (0, fO.jsxs)(fO.Fragment, {
                children: [(0, fO.jsx)(KO.c, {
                  name: "wifi"
                }), " ", OO("socialBar:sameNetwork")]
              }),
              meta: QO.length
            }), (0, fO.jsx)(hz.b, {
              players: QO,
              friends: dO,
              followsLeader: yO
            })]
          })]
        }),
        vO = (0, fO.jsx)(Jz, {
          friends: dO,
          loading: LO,
          followsLeader: yO,
          showHiddenLocationWarning: tO
        });
      return (0, fO.jsx)("div", {
        className: "SocialMenu",
        children: (0, fO.jsxs)("div", {
          className: RO()("SocialMenuInner", {
            SocialMenuFriendsOwnColumn: GO
          }),
          children: [GO && (0, fO.jsx)("div", {
            className: "SocialMenuColumn",
            children: vO
          }), (0, fO.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [GO && ZO, (0, fO.jsxs)(bz.e, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, fO.jsx)(Vz.i, {
                label: OO("socialBar:addFriend")
              }), (0, fO.jsx)(fz.b, {
                analyticsValue: "social_menu"
              }), (0, fO.jsx)(Fz.e, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), HO.length > 0 && (0, fO.jsxs)(bz.e, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, fO.jsx)(Vz.i, {
                label: OO("socialBar:invites"),
                meta: HO.length
              }), HO.map((yO => (0, fO.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, fO.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, fO.jsx)(Uz.c, {
                    invite: yO
                  })
                }), (0, fO.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, fO.jsx)(Uz.f, {
                    invite: yO
                  })
                }), (0, fO.jsx)(nO.j, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, Rz.e)(yO)
                  },
                  analyticsClick: (0, Rz.g)(yO, !0, "social_menu"),
                  children: "playRequest" === yO.destination.kind ? OO("general:accept") : OO("general:join")
                }), (0, fO.jsx)(dz.g, {
                  tooltipInner: (0, fO.jsx)(fO.Fragment, {
                    children: OO("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, fO.jsx)(nO.g, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === gO || void 0 === gO ? void 0 : gO.kind) && gO.inviteId === yO.id,
                    onClick: () => {
                      nz.e.declineInvite(yO.id)
                    },
                    analyticsClick: (0, Rz.g)(yO, !1, "social_menu"),
                    children: (0, fO.jsx)(KO.c, {
                      name: "xmark"
                    })
                  })
                })]
              }, yO.id)))]
            }), (0, fO.jsxs)(bz.e, {
              className: RO()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !LO && 0 === BO.length
              }),
              children: [(0, fO.jsx)(Vz.i, {
                label: (0, fO.jsxs)(fO.Fragment, {
                  children: [(0, fO.jsx)(KO.c, {
                    name: cz.g
                  }), " ", OO("socialBar:requests")]
                }),
                meta: (0, fO.jsxs)(fO.Fragment, {
                  children: [BO.length, BO.length === Wy.u && (0, fO.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: OO("socialBar:limitReached")
                  })]
                })
              }), LO && (0, fO.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, fO.jsx)(by.d, {})
              }), !LO && 0 === BO.length && (0, fO.jsx)("div", {
                className: "SocialMenuEmpty",
                children: OO("socialBar:noFriendRequests")
              }), !LO && BO.length > 0 && (0, fO.jsx)("div", {
                className: "PlayerRows",
                children: (0, fO.jsx)(wz.b, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [BO],
                  children: BO.map(((yO, EO) => {
                    const kO = cO.get(yO.name);
                    return (0, fO.jsxs)(Qz.f, {
                      playerSocialPreview: yO,
                      zIndex: BO.length - EO,
                      padDefaultFocus: (0, Gz.j)(gO, yO.name, EO),
                      status: kO && (0, fO.jsx)(tz.c, {
                        gameNameWithVariation: kO.gameNameWithVariation,
                        isPrivateLobby: kO.isPrivateLobby
                      }),
                      children: [(0, fO.jsx)(dz.g, {
                        tooltipInner: (0, fO.jsx)(fO.Fragment, {
                          children: OO("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, fO.jsx)(nO.d, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            wO((0, Gz.f)(bO, EO)), (0, Kz.g)(yO.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, fO.jsx)(KO.c, {
                            name: "check"
                          })
                        })
                      }), (0, fO.jsx)(dz.g, {
                        tooltipInner: (0, fO.jsx)(fO.Fragment, {
                          children: OO("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, fO.jsx)(nO.g, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            wO((0, Gz.f)(bO, EO)), (0, Kz.g)(yO.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, fO.jsx)(KO.c, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${yO.name}_${yO.isError}`)
                  }))
                })
              })]
            }), (0, fO.jsx)(Dz, {})]
          }), !GO && (0, fO.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [ZO, vO]
          })]
        })
      })
    }
    var jz = EO(4833),
      sz = EO(2982),
      oz = EO(4960),
      iz = EO(38282),
      lz = EO(38300),
      Tz = EO(1118),
      uz = EO(4802),
      qz = EO(38291);

    function xz(OO) {
      let {
        view: yO,
        claiming: EO,
        tabs: kO
      } = OO;
      const {
        t: LO
      } = (0, hO.B)(), {
        userContext: zO
      } = (0, uO.d)(), {
        config: nO,
        state: dO,
        tier: BO,
        xpIntoTier: HO,
        xpForNextTier: QO,
        placeholder: VO
      } = yO, tO = Date.now(), gO = (0, oz.q)(yO, tO), wO = BO >= nO.tierCount, bO = !VO && gO && !wO && QO > 0, DO = QO > 0 && !wO ? Math.min(100, HO / QO * 100) : 100, UO = (0, oz.k)(yO, tO);
      return (0, fO.jsxs)("header", {
        className: RO()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== kO
        }),
        children: [(0, fO.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, fO.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, fO.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: LO("seasonPass:titleSeason", {
                season: (0, PO.H)(LO, dO.seasonId)
              })
            }), (0, fO.jsx)(dz.e, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, fO.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, fO.jsx)("li", {
                  children: LO("seasonPass:infoEarnXp", {
                    xp: lz.d
                  })
                }), (0, fO.jsx)("li", {
                  children: LO("seasonPass:infoTiers", {
                    xp: nO.xpPerTier,
                    tiers: nO.tierCount
                  })
                }), (0, fO.jsx)("li", {
                  children: LO("seasonPass:infoTracks")
                }), (0, fO.jsx)("li", {
                  children: LO("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, fO.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, fO.jsx)(KO.c, {
              name: "hourglass"
            }), " ", gO ? LO("seasonPass:endsIn", {
              time: (0, uz.c)((yO.endsAtMs - tO) / 6e4)
            }) : (0, PO.d)(yO.claimEndsAtMs, LO, tO)]
          })]
        }), (0, fO.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, fO.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, fO.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: LO("seasonPass:tier"),
              "aria-label": VO ? void 0 : `${LO("seasonPass:tier")} ${BO}`,
              children: !VO && BO
            }), (0, fO.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": VO ? void 0 : Math.round(DO),
              "aria-busy": VO,
              children: [(0, fO.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${DO}%`
                }
              }), (0, fO.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!VO && wO && LO("seasonPass:passComplete"), bO && LO("seasonPass:xpProgress", {
                  xp: HO,
                  xpForNextTier: QO
                })]
              })]
            }), bO && (0, fO.jsxs)(fO.Fragment, {
              children: [(0, fO.jsx)(KO.c, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, fO.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: BO + 1
              })]
            })]
          }), (0, fO.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [gO && !wO && UO && (0, fO.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, fO.jsx)(KO.c, {
                name: "angles-up"
              }), " ", LO("seasonPass:xpBoostActive", {
                multiplier: UO.multiplier,
                time: (0, uz.c)(Math.ceil((UO.endsAtMs - tO) / 6e4))
              })]
            }), gO && !wO && !UO && (0, fO.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: LO("seasonPass:playToEarn")
            }), zO.type === Tz.e.ANONYMOUS && (0, fO.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: LO("seasonPass:logInToKeep")
            })]
          })]
        }), (0, fO.jsx)(qz.e, {
          count: yO.claimable.length,
          claiming: EO
        }), null !== kO && (0, fO.jsx)(LL.c, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: LO("seasonPass:title"),
          options: [{
            value: "pass",
            label: LO("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${LO("seasonPass:giftingTab")}`
          }],
          value: kO.value,
          onChange: kO.onChange,
          padTabs: "2"
        })]
      })
    }
    var Nz = EO(4849),
      Iz = EO(4711),
      Yz = EO(38304),
      Xz = EO(38318),
      az = EO(4038),
      Cz = EO(38316);

    function Pz(OO) {
      let {
        view: yO
      } = OO;
      const {
        t: EO,
        selectedLanguage: LO
      } = (0, hO.B)(), {
        config: zO,
        state: dO
      } = yO, BO = zO.tierCount, HO = (0, oz.q)(yO) ? (0, jz.j)(zO, dO.xp, BO) : null, [QO, VO] = (0, kO.useState)(null), tO = (0, kO.useRef)(!0);
      if ((0, kO.useEffect)((() => (tO.current = !0, () => {
          tO.current = !1
        })), []), null === HO && null === QO) return null;
      return (0, fO.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, fO.jsx)(dz.g, {
          tooltipInner: (0, fO.jsx)("div", {
            className: "CircleInfoTooltip",
            children: EO(dO.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, fO.jsx)(nO.j, {
            loading: null !== QO,
            onClick: () => {
              null !== HO && null === QO && (async OO => {
                const yO = (0, jz.f)(zO, {
                  tier: BO,
                  track: dO.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, Cz.e)(EO, LO.code, yO, BO, OO)) return;
                VO(OO);
                const kO = await (0, Cz.f)(BO, OO);
                tO.current && VO(null), null !== kO && kL.k.showMessage({
                  translationKey: kO
                })
              })(HO)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${BO}:${HO}`
            },
            children: (0, fO.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [EO("seasonPass:unlockAll"), (0, fO.jsx)("span", {
                children: "\xb7"
              }), (0, fO.jsx)(az.b, {
                amount: null !== HO && void 0 !== HO ? HO : QO
              })]
            })
          })
        })
      })
    }
    var rz = EO(38327),
      Wz = EO(1777),
      Az = EO(6668),
      ez = EO(38330),
      Sz = EO(38339);

    function Mz(OO) {
      var yO, EO;
      let {
        view: LO,
        claimingKeys: zO,
        hyperWaitingCount: nO,
        onClaim: dO,
        hidden: BO = !1
      } = OO;
      const {
        t: HO
      } = (0, hO.B)(), QO = (0, kO.useRef)(null), VO = (0, kO.useRef)(null);
      (0, Wz.b)(VO);
      const {
        config: tO,
        tier: gO,
        xpIntoTier: wO,
        xpForNextTier: bO,
        state: DO
      } = LO, UO = (0, uO.d)().userContext.getOwnedCosmeticPacks(), KO = (0, oz.q)(LO), cO = (0, Xz.i)(DO.hasHyperRank, KO), FO = (0, kO.useRef)(!1);
      (0, kO.useLayoutEffect)((() => {
        LO.placeholder || (FO.current = !1)
      }), [LO.placeholder]);
      const GO = null !== (yO = null === (EO = LO.claimable[0]) || void 0 === EO ? void 0 : EO.tier) && void 0 !== yO ? yO : Math.min(gO + 1, tO.tierCount),
        {
          drawn: ZO,
          allDrawn: vO,
          show: JO,
          showAll: pO
        } = (0, Az.f)(tO.tierCount, On, BO),
        mO = (0, kO.useRef)(null);
      (0, kO.useLayoutEffect)((() => {
        const OO = QO.current;
        if (!FO.current) {
          const yO = OO.querySelector(`[data-tier="${GO}"]`).getBoundingClientRect(),
            EO = OO.getBoundingClientRect();
          OO.scrollLeft += yO.left - EO.left - .3 * OO.clientWidth, OO.scrollTop += yO.top - EO.top - .3 * OO.clientHeight, mO.current = {
            left: OO.scrollLeft,
            top: OO.scrollTop
          }
        }
        vO || JO((0, Az.b)(OO, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [GO, LO.placeholder]), (0, kO.useLayoutEffect)((() => {
        if (vO) return;
        const OO = QO.current;
        return (0, Az.c)(OO, (() => {
          JO((0, Az.b)(OO, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [vO, JO]), (0, kO.useEffect)((() => {
        const OO = QO.current;

        function yO(yO) {
          FO.current = !0, Math.abs(yO.deltaY) <= Math.abs(yO.deltaX) || OO.scrollWidth <= OO.clientWidth || (yO.preventDefault(), OO.scrollLeft += yO.deltaY)
        }
        return OO.addEventListener("wheel", yO, {
          passive: !1
        }), () => {
          OO.removeEventListener("wheel", yO)
        }
      }), []);
      const jO = bO > 0 ? wO / bO : 1;
      return (0, fO.jsxs)("div", {
        className: RO()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !DO.hasHyperRank
        }),
        style: BO ? ez.b : void 0,
        children: [(0, fO.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, fO.jsxs)("div", {
            className: RO()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !DO.hasHyperRank || cO
            }),
            ref: VO,
            children: [(0, fO.jsx)(Iz.d, {
              track: "hyper",
              name: HO("seasonPass:hyperTrack"),
              locked: !DO.hasHyperRank
            }), (0, fO.jsx)(Xz.e, {
              waitingCount: nO,
              hasHyperRank: DO.hasHyperRank,
              accruing: KO
            })]
          }), (0, fO.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, fO.jsx)(Iz.d, {
              track: "free",
              name: HO("seasonPass:freeTrack")
            })
          })]
        }), (0, fO.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: QO,
          onPointerDown: () => {
            FO.current = !0
          },
          onScroll: OO => {
            const yO = mO.current,
              {
                scrollLeft: EO,
                scrollTop: kO
              } = OO.currentTarget;
            vO || (null === yO || void 0 === yO ? void 0 : yO.left) === EO && yO.top === kO || pO()
          },
          children: (0, fO.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [tO.tiers.map((OO => {
              const yO = OO.tier,
                EO = function(OO, yO, EO) {
                  if (OO <= yO) return "reached";
                  return EO && OO === yO + 1 ? "earning" : "locked"
                }(yO, gO, KO),
                kO = "earning" === EO,
                nO = yO === tO.tierCount,
                BO = (0, Sz.e)(yO, gO, tO.tierCount, KO, jO);
              return (0, fO.jsx)(yn, {
                tierRewards: OO,
                final: nO,
                drawTiles: nO || yO >= ZO.from && yO <= ZO.to,
                nodeState: EO,
                roadFillLeft: BO.left,
                roadFillRight: BO.right,
                progress: kO ? jO : 0,
                freeState: LO.tileState({
                  tier: yO,
                  track: "free"
                }),
                hyperState: LO.tileState({
                  tier: yO,
                  track: "hyper"
                }),
                freeClaiming: zO.has((0, oz.w)({
                  tier: yO,
                  track: "free"
                })),
                hyperClaiming: zO.has((0, oz.w)({
                  tier: yO,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, PO.j)(tO, {
                  tier: yO,
                  track: "free"
                }, UO),
                hyperOwnedSuperGems: (0, PO.j)(tO, {
                  tier: yO,
                  track: "hyper"
                }, UO),
                hasHyperRank: DO.hasHyperRank,
                onClaim: dO
              }, yO)
            })), !LO.placeholder && (0, fO.jsx)(Pz, {
              view: LO
            })]
          })
        })]
      })
    }
    const On = 2;
    const yn = (0, kO.memo)((function(OO) {
      let {
        tierRewards: yO,
        final: EO,
        drawTiles: kO,
        nodeState: LO,
        roadFillLeft: zO,
        roadFillRight: nO,
        progress: dO,
        freeState: BO,
        hyperState: HO,
        freeClaiming: QO,
        hyperClaiming: hO,
        freeOwnedSuperGems: VO,
        hyperOwnedSuperGems: tO,
        hasHyperRank: gO,
        onClaim: wO
      } = OO;
      const {
        tier: bO
      } = yO;
      return (0, fO.jsxs)("div", {
        className: RO()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: EO
        }),
        "data-tier": bO,
        children: [(0, fO.jsx)(Ln, {
          tier: bO,
          track: "hyper",
          reward: kO ? yO.hyper : null,
          tileState: HO,
          claiming: hO,
          ownedSuperGems: tO,
          hyperMark: kn(gO, HO),
          final: EO,
          onClaim: wO
        }), (0, fO.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, fO.jsx)(En, {
            side: "left",
            fill: zO
          }), (0, fO.jsx)(En, {
            side: "right",
            fill: nO
          }), (0, fO.jsx)(rz.e, {
            tier: bO,
            state: LO,
            progress: dO
          })]
        }), (0, fO.jsx)(Ln, {
          tier: bO,
          track: "free",
          reward: kO ? yO.free : null,
          tileState: BO,
          claiming: QO,
          ownedSuperGems: VO,
          hyperMark: null,
          final: EO,
          onClaim: wO
        })]
      })
    }));

    function En(OO) {
      let {
        side: yO,
        fill: EO
      } = OO;
      return (0, fO.jsx)("span", {
        className: RO()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === yO,
          SeasonPassTrackRoadRight: "right" === yO,
          SeasonPassTrackRoadFilled: EO >= 1
        }),
        children: EO > 0 && EO < 1 && (0, fO.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": EO
          }
        })
      })
    }

    function kn(OO, yO) {
      return OO ? null : "claimed" === yO ? "bolt" : "padlock"
    }

    function Ln(OO) {
      let {
        tier: yO,
        track: EO,
        reward: kO,
        tileState: LO,
        claiming: zO,
        ownedSuperGems: nO,
        hyperMark: dO,
        final: BO,
        onClaim: HO
      } = OO;
      const {
        t: QO
      } = (0, hO.B)();
      return kO ? (0, fO.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${EO}`,
        children: (0, fO.jsx)(Nz.f, {
          reward: kO,
          tileState: LO,
          track: EO,
          size: "large",
          onClaim: () => {
            HO({
              tier: yO,
              track: EO
            })
          },
          claiming: zO,
          hyperMark: dO,
          ownedSuperGems: nO,
          onPreview: () => {
            (0, Yz.k)(kO, {
              tier: yO,
              track: EO
            })
          },
          children: BO && (0, fO.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: QO("seasonPass:finalReward")
          })
        })
      }) : (0, fO.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${EO}`
      })
    }
    var zn = EO(4976),
      nn = EO(38346),
      dn = EO(38360);

    function Bn(OO) {
      let {
        show: yO
      } = OO;
      const {
        keys: EO,
        shownKey: kO
      } = (0, ez.d)(yO);
      return (0, fO.jsx)(fO.Fragment, {
        children: EO.map((OO => (0, fO.jsx)(Hn, {
          show: OO === kO
        }, OO)))
      })
    }

    function Hn(OO) {
      let {
        show: yO
      } = OO;
      const {
        t: EO
      } = (0, hO.B)(), LO = (0, Ey.i)();
      (0, kO.useEffect)((() => yO ? Yz.e : void 0), [yO]);
      const [zO, nO] = (0, sz.c)((OO => {
        (0, CO.reportAnalyticsClick)({
          id: "season_pass.open",
          value: OO
        })
      })), {
        userContext: dO
      } = (0, uO.d)(), BO = "loaded" === LO.status ? LO.view : "noSeason" === LO.status ? null : (0, iz.d)(dO.getPlayerRanks().includes("hyper"));
      return (0, fO.jsxs)("div", {
        className: "SeasonPassScreen",
        style: yO ? void 0 : ez.b,
        children: [null === BO && "loading" === LO.status && (0, fO.jsx)(by.d, {}), null === BO && "error" === LO.status && (0, fO.jsx)(Qn, {}), "noSeason" === LO.status && (0, fO.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, fO.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, PO.g)(EO)
          })
        }), null !== BO && (0, fO.jsx)(Vn, {
          show: yO,
          view: BO,
          claimingKeys: "loaded" === LO.status ? LO.claimingKeys : hn,
          loadFailed: "error" === LO.status,
          tab: zO,
          onTabChange: nO
        })]
      })
    }

    function Qn() {
      const {
        t: OO
      } = (0, hO.B)();
      return (0, fO.jsx)(dn.b, {
        message: OO("seasonPass:errorLoad"),
        onRetry: () => {
          Ey.e.retry()
        }
      })
    }
    const hn = new Set;

    function Vn(OO) {
      let {
        show: yO,
        view: EO,
        claimingKeys: LO,
        loadFailed: zO,
        tab: nO,
        onTabChange: dO
      } = OO;
      const BO = EO.config.gifting,
        HO = null !== BO && "gifting" === nO,
        QO = EO.config.tiers.filter((OO => "needsHyper" === EO.tileState({
          tier: OO.tier,
          track: "hyper"
        }))).length,
        hO = LO.size > 0,
        VO = (0, zn.A)(),
        tO = (0, kO.useRef)({
          view: EO,
          itemsEnabled: VO
        });
      tO.current = {
        view: EO,
        itemsEnabled: VO
      };
      const gO = (0, kO.useCallback)((OO => {
          const {
            view: yO,
            itemsEnabled: EO
          } = tO.current, kO = (0, jz.f)(yO.config, OO);
          null !== kO && (0, oz.t)(kO, yO, EO) ? (0, Yz.k)(kO, OO) : function(OO) {
            Ey.e.claim(OO).catch((OO => {
              console.error("Failed to claim season pass reward", OO)
            }))
          }(OO)
        }), []),
        {
          keys: wO,
          shownKey: bO
        } = (0, ez.d)(!HO && !zO);
      return (0, fO.jsxs)("div", {
        className: RO()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: HO,
          SeasonPassScreenPlaceholder: EO.placeholder
        }),
        children: [(0, fO.jsx)(xz, {
          view: EO,
          claiming: hO,
          tabs: null !== BO ? {
            value: nO,
            onChange: dO
          } : null
        }), HO && (0, fO.jsx)(nn.e, {
          seasonId: EO.state.seasonId,
          config: BO,
          accruing: (0, oz.q)(EO)
        }, EO.state.seasonId), !HO && zO && (0, fO.jsx)(Qn, {}), wO.map((OO => {
          const zO = !yO || OO !== bO;
          return (0, fO.jsxs)(kO.Fragment, {
            children: [(0, fO.jsx)(Mz, {
              view: EO,
              claimingKeys: LO,
              hyperWaitingCount: QO,
              onClaim: gO,
              hidden: zO
            }), (0, fO.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: zO ? ez.b : void 0,
              children: [(0, fO.jsx)(qz.e, {
                count: EO.claimable.length,
                claiming: hO
              }), (0, fO.jsx)(Xz.e, {
                waitingCount: QO,
                hasHyperRank: EO.state.hasHyperRank,
                accruing: (0, oz.q)(EO)
              })]
            })]
          }, OO)
        }))]
      })
    }
    const tn = () => Promise.all([EO.e(303), EO.e(334), EO.e(302), EO.e(314), EO.e(337), EO.e(345), EO.e(338)]).then((() => EO(44483))),
      gn = (0, yy.b)() ? {
        Label: (0, kO.lazy)((() => tn().then((OO => ({
          default: OO.LegacyAchievementsTabLabel
        }))))),
        Shown: (0, kO.lazy)((() => tn().then((OO => ({
          default: OO.LegacyAchievementsTabShown
        }))))),
        Body: (0, kO.lazy)(tn)
      } : null,
      wn = OO => {
        let {
          action: yO,
          padAction: EO
        } = OO;
        const {
          isTouchScreen: kO
        } = (0, zO.r)(["isTouchScreen"]), LO = (0, jO.x)();
        return kO && !LO ? null : (0, fO.jsx)(mO.c, {
          className: "EverythingMenuTabKey",
          noaAction: yO,
          padHidesKey: !0,
          padMenuShortcut: EO
        })
      },
      bn = (0, kO.memo)((function() {
        const {
          t: OO
        } = (0, hO.B)(), {
          gameState: yO,
          crosshairGameView: EO,
          everythingMenuOverLoadingScreen: UO
        } = (0, zO.r)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen"]), KO = (0, Ly.u)((0, ky.h)()), {
          userContext: cO
        } = (0, uO.d)(), FO = (0, Ey.j)(), GO = (0, iO.usePurchasesAllowed)(), mO = (0, JO.K)(), {
          view: jO
        } = (0, eO.w)(), qO = "dot" === mO || null === mO && "ready" === (null === jO || void 0 === jO ? void 0 : jO.kind), xO = (OO, yO) => (0, fO.jsx)(wn, {
          action: OO,
          padAction: yO
        }), [NO, IO] = (0, kO.useState)(null), [YO, yy] = (0, kO.useState)(null), ny = (0, kO.useRef)(null), dy = (0, kO.useRef)(null);
        (0, kO.useEffect)((() => {
          var OO;
          const yO = null === (OO = dy.current) || void 0 === OO ? void 0 : OO.querySelector(".EverythingMenuTabActive");
          null === yO || void 0 === yO || yO.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [KO]);
        const By = {
            ..."inGame" === yO ? {} : (0, nO.gb)({
              focusOnClick: !1
            }),
            ...dO.d
          },
          Hy = OO => {
            const yO = (0, BO.h)((yO => {
              (0, nO.$)(yO.currentTarget), ky.c.openPage(OO)
            }), "pointerup");
            return {
              ...By,
              onPointerDown: OO => {
                By.onPointerDown(OO), yO.onPointerDown(OO)
              },
              onPointerUp: OO => {
                By.onPointerUp(OO), yO.onPointerUp(OO)
              },
              onClick: yO.onClick
            }
          },
          Qy = gn && (0, fO.jsx)("div", {
            ...Hy(wO.u),
            "data-pad-tab": !0,
            "data-pad-selected": KO === wO.u ? "true" : void 0,
            className: RO()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: KO === wO.u
            }),
            children: (0, fO.jsx)(kO.Suspense, {
              fallback: null,
              children: (0, fO.jsx)(gn.Label, {})
            })
          }),
          hy = null !== KO;
        (0, kO.useEffect)((() => {
          KO === wO.m.CUSTOMISATION ? (0, CO.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, AO.d)()
          }) : null === KO && zO.e.get("everythingMenuOverLoadingScreen") && zO.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [KO]);
        const Vy = KO !== wO.m.COSMETIC_SHOP && !EO,
          ty = KO === wO.m.SHOP;
        async function gy() {
          await async function() {
            if (!NO) return;
            await NO(), IO(null)
          }(), ky.c.close()
        }
        const wy = (0, kO.useRef)(null),
          by = (0, kO.useCallback)((() => null !== wy.current && (0, oO.d)(wy.current)), []);

        function Dy() {
          ky.c.back()
        }(0, kO.useEffect)((() => ky.c.registerStepBack((() => !!by() || !!NO && (gy(), !0)))), [by, NO]);
        const Uy = (0, kO.useMemo)((() => "inGame" === yO ? {
            text: OO("settingsMenu:exitGame"),
            onClick: () => {
              (0, sO.e)()
            }
          } : (0, VO.isDiscordClient)() ? {
            text: OO("settingsMenu:exitGame"),
            onClick: () => {
              (0, tO.p)()
            }
          } : null), [yO, OO]),
          Ry = hy && !EO,
          Ky = "inGame" !== yO,
          cy = Ry && Ky,
          Fy = Ky || KO === wO.u;
        (0, kO.useLayoutEffect)((() => {
          if (cy) return zO.e.set({
            menuCoversPage: !0
          }), () => {
            zO.e.set({
              menuCoversPage: !1
            })
          }
        }), [cy]);
        const fy = (0, kO.useRef)(null),
          Gy = Ry && !(0, Ly.d)(KO) && "inGame" === yO;
        (0, SO.f)(fy, Gy, ".EverythingMenuBackButton", "leave"), (0, SO.f)(fy, Gy, ".EverythingMenuBody", "menu");
        const Zy = (0, fO.jsx)("div", {
          className: RO()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== YO
          }),
          onClick: Dy,
          children: (0, fO.jsx)(nO.h, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, fO.jsx)(HO.c, {
          showing: hy,
          globallyUniqueKey: zy.b,
          alwaysMountChildren: !0,
          keepsMovement: ty,
          doGameplayStartStopOnShow: "inGame" === yO,
          children: (0, fO.jsx)(gO.b, {
            className: RO()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: UO
            }),
            show: Ry,
            children: (0, fO.jsx)(QO.e, {
              close: Dy,
              togglePointerLock: !1,
              closeClassnameList: null !== YO ? vO.e : void 0,
              closeOnPressBackground: vO.f,
              children: (0, fO.jsxs)("div", {
                className: "EverythingMenu",
                ref: fy,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": Fy ? "1" : "0.85"
                },
                children: [!(0, Ly.d)(KO) && (0, fO.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, fO.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [Uy && (0, fO.jsx)(nO.c, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: Uy.onClick,
                      children: Uy.text
                    }), (0, fO.jsx)(XO, {}), hy && GO && (0, fO.jsx)("div", {
                      ...By,
                      className: "EverythingMenuWallet",
                      title: OO("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, JO.r)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, fO.jsx)(pO.e, {})
                    })]
                  }), (0, fO.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: dy,
                    "data-pad-tabs": "1",
                    children: [(0, fO.jsxs)("div", {
                      ...Hy(wO.m.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": KO === wO.m.SETTINGS ? "true" : void 0,
                      className: RO()("EverythingMenuTab EverythingMenuTabSettings", {
                        EverythingMenuTabActive: KO === wO.m.SETTINGS
                      }),
                      children: [OO("general:settings"), xO("OpenSettings", "pause")]
                    }), (0, fO.jsxs)("div", {
                      ...Hy(wO.m.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": KO === wO.m.CUSTOMISATION ? "true" : void 0,
                      className: RO()("EverythingMenuTab", {
                        EverythingMenuTabActive: KO === wO.m.CUSTOMISATION
                      }),
                      children: [OO("general:player"), xO("OpenCharacterCustomization")]
                    }), TO.featureFlags.useSocialFeatures && (0, fO.jsxs)("div", {
                      ...Hy(wO.m.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": KO === wO.m.SOCIAL ? "true" : void 0,
                      className: RO()("EverythingMenuTab", {
                        EverythingMenuTabActive: KO === wO.m.SOCIAL
                      }),
                      ...(0, CO.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, KO === wO.m.SOCIAL),
                      children: [OO("socialBar:social"), (0, fO.jsx)(aO.e, {})]
                    }), FO && (0, fO.jsx)("div", {
                      ...Hy(wO.m.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": KO === wO.m.SEASON_PASS ? "true" : void 0,
                      className: RO()("EverythingMenuTab", {
                        EverythingMenuTabActive: KO === wO.m.SEASON_PASS
                      }),
                      children: (0, PO.H)(OO, FO.seasonId)
                    }), Qy && gn && (0, fO.jsx)(kO.Suspense, {
                      fallback: Qy,
                      children: (0, fO.jsx)(gn.Shown, {
                        children: Qy
                      })
                    }), (0, eO.m)(jO) && (0, fO.jsxs)("div", {
                      ...Hy(wO.m.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": KO === wO.m.COSMETIC_SHOP ? "true" : void 0,
                      className: RO()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: KO === wO.m.COSMETIC_SHOP
                      }),
                      children: [(0, fO.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: OO("store:title")
                      }), "new" === mO && (0, fO.jsx)(rO.e, {}), qO && (0, fO.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === yO && (0, fO.jsxs)("div", {
                      ...Hy(wO.m.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": KO === wO.m.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: RO()("EverythingMenuTab", {
                        EverythingMenuTabActive: KO === wO.m.LOBBY_LEADERBOARD
                      }),
                      children: [OO("general:lobby"), xO("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, fO.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: Zy
                  })]
                }), (0, Ly.d)(KO) && null === YO && Zy, (0, Ly.d)(KO) && null !== YO && (0, LO.createPortal)(Zy, YO), (0, fO.jsxs)("div", {
                  ref: wy,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, fO.jsx)(DL, {
                    show: KO === wO.m.SETTINGS,
                    setBeforeResumeCallback: IO
                  }), (0, fO.jsx)(cL, {
                    show: KO === wO.m.CUSTOMISATION
                  }), (0, fO.jsx)(WO.d.Provider, {
                    value: yy,
                    children: (0, fO.jsx)(kO.Suspense, {
                      fallback: null,
                      children: (0, fO.jsx)(DO.d, {
                        show: KO === wO.m.SHOP,
                        LegacySidebar: ZO
                      })
                    })
                  }), (0, fO.jsx)(vL, {
                    show: KO === wO.m.LOBBY_LEADERBOARD
                  }), GO && (0, fO.jsx)(kz, {
                    show: KO === wO.m.COSMETIC_SHOP
                  }), !GO && (0, fO.jsx)(zz, {
                    show: KO === wO.m.COSMETIC_SHOP
                  }), (0, fO.jsx)(pz, {
                    show: KO === wO.m.SOCIAL
                  }), (0, fO.jsx)(Bn, {
                    show: KO === wO.m.SEASON_PASS
                  }), gn && KO === wO.u && (0, fO.jsx)(kO.Suspense, {
                    fallback: null,
                    children: (0, fO.jsx)(gn.Body, {})
                  })]
                }), (0, fO.jsx)(kO.Suspense, {
                  fallback: null,
                  children: (0, fO.jsx)(Oy.h, {})
                }), !(0, TO.isMobileApp)() && (0, MO.m)() && (0, bO.h)(cO.getPlayerRanks()) && (0, fO.jsx)(gO.b, {
                  ref: ny,
                  className: RO()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: ty
                  }),
                  show: Vy,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, fO.jsx)(lO.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: ny
                    },
                    showing: hy && Vy,
                    verticalAlign: "center",
                    horizontalAlign: ty ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  12290: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => FO,
      d: () => KO,
      h: () => cO
    });
    var kO = EO(2436),
      LO = EO(2498),
      zO = EO(4123),
      nO = EO(4067),
      dO = EO(4134),
      BO = EO(4180),
      HO = EO(4060),
      QO = EO(4096),
      hO = EO(4082),
      VO = EO(4125);
    const tO = {
        ...HO.y,
        hudId: "tasks"
      },
      gO = {
        ...HO.k,
        hudId: "cosmetics"
      },
      wO = {
        ...HO.s,
        hudId: "scoreboard"
      },
      bO = {
        ...HO.m,
        hudId: "emotes"
      },
      DO = {
        ...HO.p,
        hudId: "invite"
      },
      UO = {
        ...HO.J,
        hudId: "invite"
      },
      RO = {
        id: "CodeEditor",
        icon: "code",
        noaAction: null,
        open: () => {
          (0, nO.s)(kO.gameBridge.lookup("localPos", null), "touch_button")
        }
      };

    function KO() {
      return function(OO, yO) {
        const EO = [...OO, ...yO];
        return (0, BO.E)(dO.E).flatMap((OO => EO.filter((yO => yO.hudId === OO))))
      }(function() {
        const OO = !!(0, hO.k)("canCustomiseChar"),
          yO = [];
        return (0, HO.C)() && yO.push(tO), OO && yO.push(gO), yO.push(wO, bO), yO
      }(), function() {
        const OO = (0, LO.h)("connectedGame", VO.d);
        return (0, zO.b)() ? [DO] : OO ? [UO] : []
      }())
    }

    function cO() {
      const OO = KO();
      return dO.E.filter((yO => !BO.k.has(yO) || OO.some((OO => OO.hudId === yO))))
    }

    function FO() {
      return {
        rightOfCamera: (0, QO.e)() ? HO.u : null,
        leftEnd: null === (0, HO.A)() ? null : RO
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);