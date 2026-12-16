export const id = 258;
export const ids = [258];
export const modules = {
  39478: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      LegacyEverythingMenu: () => nE
    });
    var pI = iI(66),
      rI = iI(88),
      mI = iI(12),
      EI = iI(2008),
      gI = iI(1645),
      wI = iI(2046),
      MI = iI(39038),
      uI = iI(7080),
      xI = iI(1566),
      kI = iI(870),
      eI = iI(1821),
      PI = iI(6452),
      DI = iI(453),
      LI = iI(6548),
      XI = iI(39043),
      HI = iI(1427),
      qI = iI.n(HI),
      hI = iI(1908),
      ZI = iI(2904),
      KI = iI(1477),
      yI = iI(1453);

    function cI(II) {
      return !!II.iconElement || !!II.faIcon
    }

    function nI(II) {
      let {
        items: JI,
        link: iI,
        onClick: pI,
        selectedItemId: rI,
        className: mI,
        padStartsOnTab: gI = !0
      } = II;
      const {
        t: wI
      } = (0, xI.D)(), MI = (0, KI.w)(), uI = [];
      for (const EI of JI) {
        var kI;
        const II = uI[uI.length - 1];
        var eI;
        if (II && II.title === (null !== (kI = EI.section) && void 0 !== kI ? kI : null)) II.items.push(EI);
        else uI.push({
          title: null !== (eI = EI.section) && void 0 !== eI ? eI : null,
          items: [EI]
        })
      }
      const PI = MI && JI.every(cI);
      return (0, yI.jsxs)("div", {
        className: qI()("LegacyMenuSideBarBody", mI),
        "data-pad-tabs": "2",
        children: [uI.map(((II, JI) => {
          var iI;
          return (0, yI.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [II.title && (0, yI.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: wI(II.title)
            }), II.items.map((II => {
              var JI;
              const iI = cI(II);
              return (0, yI.jsxs)("div", {
                "data-pad-tab": !0,
                "data-menu-tab": II.id,
                "data-pad-selected": rI === II.id ? "true" : void 0,
                "data-pad-default-focus": gI && rI === II.id || void 0,
                className: qI()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: rI === II.id
                }),
                onClick: () => {
                  pI(II.id)
                },
                children: [iI && (0, yI.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (JI = II.iconElement) && void 0 !== JI ? JI : (0, yI.jsx)(hI.d, {
                    name: II.faIcon
                  })
                }), (!MI || !iI) && (0, yI.jsx)("div", {
                  children: wI(II.title)
                }), II.redDot && (0, yI.jsx)(ZI.e, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, II.id)
            }))]
          }, null !== (iI = II.title) && void 0 !== iI ? iI : JI)
        })), iI && (0, yI.jsxs)("div", {
          ...(0, EI.fb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": PI ? wI(iI.title) : void 0,
          title: PI ? wI(iI.title) : void 0,
          onClick: iI.onClick,
          children: [(0, yI.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, yI.jsx)(hI.d, {
              name: iI.faIcon
            })
          }), !PI && (0, yI.jsx)("div", {
            children: wI(iI.title)
          }), !PI && (0, yI.jsx)(hI.d, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var CI = iI(39133),
      FI = iI(3274),
      NI = iI(4746),
      AI = iI(2648),
      VI = iI(1928),
      bI = iI(12451),
      WI = iI(12216),
      GI = iI(2771),
      jI = iI(5775),
      oI = iI(114),
      fI = iI(1481),
      sI = iI(3158),
      tI = iI(5457),
      SI = iI(5451),
      TI = iI(5573);

    function dI() {
      const {
        t: II
      } = (0, xI.D)(), {
        partyInformation: JI
      } = (0, sI.n)();
      return (0, yI.jsx)(EI.J, {
        className: "PlayWithFriendsButton SmallTextLight PlayWithFriendsButtonIconOnly",
        showPress: !0,
        ariaLabel: II("socialBar:playWithFriends"),
        title: II("socialBar:playWithFriends"),
        analyticsClick: (0, SI.o)("in_game_menu", null !== JI),
        onClick: () => {
          (0, tI.g)()
        },
        children: (0, yI.jsx)(hI.d, {
          name: "user-group"
        })
      })
    }

    function aI() {
      const {
        gameState: II
      } = (0, mI.o)(["gameState"]);
      return "inGame" !== II || !oI.featureFlags.useSocialFeatures || (0, TI.c)() ? null : (0, yI.jsx)(dI, {})
    }
    var OI = iI(4640),
      YI = iI(2048),
      RI = iI(5218),
      QI = iI(39162),
      UI = iI(39095),
      lI = iI(4232),
      vI = iI(4667),
      zI = iI(39406);
    var BI = iI(6003),
      IJ = iI(39416),
      JJ = iI(4581),
      iJ = iI(5426),
      pJ = iI(1429),
      rJ = iI(1441),
      mJ = iI(1680),
      EJ = iI(7136);

    function gJ(II) {
      let {
        columnRef: JI,
        shown: iI = !0,
        ...rI
      } = II;
      const mI = (0, pI.useRef)(null),
        {
          before: EI,
          after: gI
        } = (0, EJ.e)(mI, "y");
      return (0, pI.useLayoutEffect)((() => {
        const II = mI.current,
          JI = II.querySelector(".ActiveMenuSideBarBodyTab");
        if (!JI || 0 === II.clientHeight) return;
        const iI = parseFloat(getComputedStyle(II).scrollPaddingTop) || 0,
          pI = II.getBoundingClientRect(),
          rI = JI.getBoundingClientRect();
        rI.top < pI.top + iI ? II.scrollTop -= pI.top + iI - rI.top : rI.bottom > pI.bottom - iI && (II.scrollTop += rI.bottom - (pI.bottom - iI))
      }), [rI.selectedItemId, iI]), (0, yI.jsxs)("div", {
        ref: JI,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, yI.jsx)("div", {
          ref: mI,
          className: qI()("LegacyMenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: EI,
            MenuSidebarScrollMoreBelow: gI
          }),
          children: (0, yI.jsx)(nI, {
            ...rI
          })
        }), gI && (0, yI.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, yI.jsx)(hI.d, {
            name: "angle-down"
          })
        })]
      })
    }
    var wJ = iI(4056),
      MJ = iI(1220),
      uJ = iI(4376),
      xJ = iI(5109),
      kJ = iI(2679),
      eJ = iI(4251),
      PJ = iI(4258),
      DJ = iI(2346),
      LJ = iI(2021),
      XJ = iI(9932),
      HJ = iI(38668),
      qJ = iI(4603);

    function hJ(II) {
      let {
        setApplySettingsCallback: JI
      } = II;
      const {
        clientEscMenuOptions: iI
      } = (0, mI.o)(["clientEscMenuOptions"]), [rI, gI] = (0, pI.useState)(!1), [wI, MI] = (0, pI.useState)(!1), [uI, xI] = (0, pI.useState)(6400), [kI, eI] = (0, pI.useState)(3600), [PI, DI] = (0, pI.useState)(!1), [LI, XI] = (0, pI.useState)(!1);

      function HI(II) {
        const JI = "screenshot" === II ? MI : gI;
        JI(!0);
        const iI = PI ? "normals" : LI ? "depth" : null;
        HJ.devTools.downloadScene(II, {
          width: uI,
          height: kI,
          colouring: iI
        }).catch((II => {
          console.error("Couldn't download the scene", II)
        })).finally((() => {
          JI(!1)
        }))
      }
      return (0, yI.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, yI.jsxs)("div", {
          className: "SettingBox",
          children: [(0, yI.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, yI.jsx)(EI.g, {
            onClick: qJ.d,
            children: "Open Console"
          })]
        }), (0, yI.jsx)(XJ.e, {
          label: "Disable Ambient Occlusion",
          checked: iI.disableAmbientOcclusion,
          onClick: II => {
            mI.d.setClientEscMenuOptions({
              disableAmbientOcclusion: II
            }), JI((() => XJ.l))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), HJ.devTools.supports("ambientLight") && (0, yI.jsx)(XJ.j, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: iI.ambientLightIntensity,
          onChange: II => {
            HJ.devTools.setAmbientLightIntensity(II).then((() => {
              mI.d.setClientEscMenuOptions({
                ambientLightIntensity: II
              })
            })).catch((II => {
              console.error("Couldn't set the ambient light", II)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), HJ.devTools.supports("weaponRaycasts") && (0, yI.jsx)(XJ.e, {
          label: "Show Weapon Raycasts",
          checked: iI.showWeaponRaycasts,
          onClick: II => {
            mI.d.setClientEscMenuOptions({
              showWeaponRaycasts: II
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, yI.jsx)(XJ.e, {
          label: "Hide Nametags",
          checked: iI.hideNametags,
          onClick: II => {
            mI.d.setClientEscMenuOptions({
              hideNametags: II
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), HJ.devTools.supports("sceneDownload") && (0, yI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, yI.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, yI.jsx)(XJ.e, {
              label: "Apply normal-based coloring",
              checked: PI,
              onClick: II => {
                DI(II), II && XI(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, yI.jsx)(XJ.e, {
              label: "Apply depth-based coloring",
              checked: LI,
              onClick: II => {
                XI(II), II && DI(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, yI.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, yI.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, yI.jsx)(DJ.e, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (II, JI) => {
                  const iI = parseInt(II) || 6400;
                  xI(iI)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: uI.toString()
              }), (0, yI.jsx)("span", {
                children: "X"
              }), (0, yI.jsx)(DJ.e, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (II, JI) => {
                  const iI = parseInt(II) || 3600;
                  eI(iI)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: kI.toString()
              })]
            }), (0, yI.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, yI.jsxs)(EI.g, {
                onClick: () => {
                  HI("screenshot")
                },
                disabled: wI,
                children: [wI && (0, yI.jsx)(LJ.d, {}), "Download Screenshot"]
              }), (0, yI.jsxs)(EI.g, {
                onClick: () => {
                  HI("glb")
                },
                disabled: rI,
                children: [rI && (0, yI.jsx)(LJ.d, {}), "Download GLB"]
              })]
            })]
          }), (0, yI.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    iI(38682);
    var ZJ = iI(5787),
      KJ = iI(1488),
      yJ = iI(38687),
      cJ = iI(4956),
      nJ = iI(4972),
      CJ = iI(2083),
      FJ = iI(805),
      NJ = iI(2862),
      AJ = iI(2985),
      VJ = iI(38690),
      bJ = iI(2066),
      WJ = iI(468),
      GJ = iI(749),
      jJ = iI(4260),
      oJ = iI(2797),
      fJ = iI(6821),
      sJ = iI(38706),
      tJ = iI(38714),
      SJ = iI(6701),
      TJ = iI(4961),
      dJ = iI(38723),
      aJ = iI(4797),
      OJ = iI(38737),
      YJ = iI(38740),
      RJ = iI(1639),
      QJ = iI(1596),
      UJ = iI(38743),
      lJ = iI(5707),
      vJ = iI(4759),
      zJ = iI(4328);

    function BJ(II) {
      let {
        showing: JI
      } = II;
      const {
        t: iI
      } = (0, xI.D)(), {
        data: pI,
        failed: rI
      } = (0, vJ.h)(lJ.f, JI);
      return 0 === (null === pI || void 0 === pI ? void 0 : pI.length) || null === pI && !rI ? null : (0, yI.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, yI.jsx)("div", {
          className: "AccountSettingsLabel",
          children: iI("paymentHistory:title")
        }), null === pI && rI && (0, yI.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: iI("paymentHistory:loadFailed")
        }), null !== pI && (0, yI.jsx)("ul", {
          className: "PaymentHistoryList",
          children: pI.map((II => (0, yI.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, yI.jsx)(zJ.c, {
              entry: II
            }), (0, yI.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, yI.jsx)("div", {
                children: (0, zJ.j)(iI, II)
              }), (0, yI.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(II.at).toLocaleDateString(), "number" === typeof II.orderId && ` \xb7 ${iI("paymentHistory:order",{orderId:II.orderId})}`]
              })]
            })]
          }, (0, lJ.d)(II))))
        })]
      })
    }
    var Ii = iI(38748),
      Ji = iI(5381),
      ii = iI(1604),
      ri = iI(1630),
      mi = iI(1857),
      Ei = iI(7304),
      gi = iI(1169),
      wi = iI(1574),
      Mi = iI(38725),
      ui = iI(38779),
      xi = iI(7332);

    function ki(II) {
      let {
        showing: JI
      } = II;
      const {
        userContext: iI,
        isUserContextUpdating: rI
      } = (0, fI.b)(), {
        t: gI
      } = (0, xI.D)(), [wI, MI] = (0, pI.useState)(!1), [uI, PI] = (0, pI.useState)(null), [DI, LI] = (0, pI.useState)(null), XI = (0, pI.useRef)(JI);
      (0, pI.useEffect)((() => (XI.current = JI, () => {
        XI.current = !1
      })), [JI]);
      const HI = rI || wI,
        qI = wI || rI && (null === DI || void 0 === DI ? void 0 : DI.account) === iI.whamm;
      return (0, yI.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, yI.jsxs)(EI.Q, {
          onClick: async function() {
            if (!wI) {
              MI(!0);
              try {
                const II = await async function() {
                  const [II, JI] = await Promise.all([(0, Mi.c)(), Pi(iI)]);
                  if (!XI.current) return ii.c.ok();
                  const pI = (0, ri.e)(iI.getPlayerName(), !oI.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await mi.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: pI
                        }
                      },
                      subtitle: (0, yI.jsx)(ui.f, {
                        warning: ei(iI.hasLogin(), JI),
                        subscriptions: II
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: JI ? gI("auth:deleteAccountTypedConfirm", {
                        playerName: pI
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return ii.c.ok();
                  const rI = await (0, KJ.postJsonWithMetricsCookiesAndJsonResponse)(`${wi.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: mI.d.get("gameState")
                  }, {
                    retries: 3
                  }, iI.getMetricsCookies());
                  if (rI.error) return ii.c.error(rI.error);
                  const {
                    deletion: EI
                  } = rI;
                  await mi.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, yI.jsx)(ui.d, {
                      deletion: EI
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, kI.isDiscordClient)() && (await eI.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return xi.e.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), LI({
                    account: iI.whamm
                  }), (0, Ei.g)(iI.whamm, {
                    keepStoredGuest: !0
                  }), ii.c.ok()
                }(), JI = II.isError() ? II.asError().message : null;
                PI(JI)
              } catch (II) {
                console.error("Failed to delete account:", II), PI(gI("auth:genericDeleteAccountError"))
              }
              MI(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: HI,
          children: [qI && (0, yI.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, yI.jsx)(LJ.d, {})
          }), gI("auth:deleteAccount")]
        }), uI && (0, yI.jsx)("div", {
          className: "DeleteAccountError",
          children: uI
        })]
      })
    }

    function ei(II, JI) {
      return (0, kI.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : II ? "auth:deleteAccountLossWarning" : JI ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function Pi(II) {
      try {
        const {
          accountCreatedAt: JI
        } = await (0, gi.i)(bJ.e.getPlayerProfile(II, {
          lowerCaseName: II.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== JI && Date.now() - JI >= 7 * WJ.i
      } catch (JI) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", JI), !0
      }
    }
    iI(38786);
    var Di = iI(5489),
      Li = iI(6662),
      Xi = iI(6660);

    function Hi(II) {
      let {
        showing: JI
      } = II;
      const {
        t: iI
      } = (0, xI.D)(), {
        data: pI,
        failed: rI
      } = (0, vJ.h)(Di.c, JI), mI = null === pI ? null : (0, Di.f)(pI);
      return (0, yI.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, yI.jsx)("div", {
          className: "AccountSettingsLabel",
          children: iI("settingsMenu:blockedAndIgnoredPlayers")
        }), null === mI && !rI && (0, yI.jsx)(LJ.d, {}), null === mI && rI && (0, yI.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [iI("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, yI.jsx)(EI.g, {
            className: "SmallTextLight",
            onClick: () => {
              Di.c.refresh()
            },
            children: iI("general:tryAgain")
          })]
        }), 0 === (null === mI || void 0 === mI ? void 0 : mI.length) && (0, yI.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: iI("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== mI && mI.length > 0 && (0, yI.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: mI.map((II => {
            let {
              name: JI,
              exclusion: pI
            } = II;
            const rI = Xi.g[pI];
            return (0, yI.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, yI.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: JI
              }), (0, yI.jsx)(EI.k, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, Li.e)(rI, JI, {
                    chatMessage: null
                  })
                },
                children: iI(Xi.i[rI].text)
              })]
            }, JI)
          }))
        })]
      })
    }
    const qi = (0, pI.memo)((function(II) {
      var JI;
      let {
        showing: iI,
        inGame: rI
      } = II;
      const {
        t: gI,
        selectedLanguage: wI
      } = (0, xI.D)(), {
        hideSocialLocationFrom: MI
      } = (0, mI.o)(["hideSocialLocationFrom"]), uI = (0, GI.usePurchasesAllowed)(), eI = (0, Ji.g)();
      (0, TJ.j)();
      const PI = (0, wJ.b)(),
        {
          userContext: DI,
          isUserContextUpdating: LI
        } = (0, fI.b)(),
        XI = (0, WJ.sc)((0, xI.m)(wI.code, "general:timeLeft"), DI.superRankInfo),
        HI = null === (JI = (0, OJ.c)(iI)) || void 0 === JI ? void 0 : JI.text,
        ZI = Date.now(),
        KI = (0, oJ.j)(ZI),
        cI = (0, jJ.s)(ZI),
        nI = (0, oJ.f)(ZI),
        CI = (0, jJ.n)(KI.id),
        {
          purchasing: NI,
          error: AI,
          purchase: VI
        } = (0, cJ.c)(nJ.e),
        bI = nI && (0, yI.jsxs)(EI.p, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, aJ.c)({
              productId: cI.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, yI.jsx)(jJ.h, {}), gI(CI.giftKey)]
        }),
        WI = (0, jJ.l)(DI.getPlayerRanks(), ZI),
        jI = (0, jJ.p)(DI.superRankInfo, ZI),
        sI = (0, tJ.e)(),
        tI = (0, SJ.e)(null !== jI && void 0 !== jI ? jI : ZI, "superRankEnds:settingsLine"),
        SI = KI.id !== GJ.s.id || (0, WJ.Ic)(DI.superRankInfo),
        TI = SI && !WI && (0, WJ.Ic)(DI.superRankInfo) ? DI.superRankInfo : null,
        dI = XI ? gI("general:timeLeft", {
          time: XI
        }) : !(SI && uI) && HI,
        [aI, OI] = (0, pI.useState)(!1),
        RI = (0, pI.useRef)(null);
      (0, ZJ.c)(RI, rI);
      const QI = (0, pI.useRef)(null),
        UI = (0, NJ.i)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        lI = DI !== KJ.NULL_USER_CONTEXT && !DI.isLoggedIn(),
        vI = lI && 0 !== (null === UI || void 0 === UI ? void 0 : UI.length),
        zI = lI && !DI.hasLogin(),
        [BI, IJ] = (0, pI.useState)([]),
        [JJ, iJ] = (0, pI.useState)(!1),
        rJ = DI.playerHasRank("youtuber"),
        mJ = (0, pI.useCallback)((() => bJ.e.getPlayerProfile(DI, {
          lowerCaseName: DI.getPlayerName().toLowerCase()
        }).then((II => {
          IJ(II.socialLinks)
        })).catch((II => {
          console.error("Failed to refresh social links", II)
        }))), [DI]);
      (0, pI.useEffect)((() => (!0 === iI ? (clearInterval(QI.current), QI.current = setInterval(PI, 1e3)) : clearInterval(QI.current), () => {
        clearInterval(QI.current)
      })), [iI, PI]), (0, pI.useEffect)((() => {
        if (!iI || !rJ || LI) return;
        let II = !1;
        return iJ(!0), IJ([]), bJ.e.getPlayerProfile(DI, {
          lowerCaseName: DI.getPlayerName().toLowerCase()
        }).then((JI => {
          II || IJ(JI.socialLinks)
        })).catch((II => {
          console.error("Failed to load social links", II)
        })).finally((() => {
          II || iJ(!1)
        })), () => {
          II = !0
        }
      }), [iI, rJ, LI, DI]);
      const EJ = (0, yI.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [gI("homePage:discordNamePopupTitle"), (0, yI.jsxs)(CJ.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, FJ.i)({
            name: DI.getPlayerName()
          }),
          onClick: rI ? void 0 : () => {
            pJ.b.close()
          },
          children: [(0, yI.jsx)(hI.d, {
            name: "arrow-up-right-from-square"
          }), " ", gI(rI ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, yI.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [rI && (0, yI.jsx)(RJ.d, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: gI("settingsMenu:accountSettingsInGameWarning")
        }), rI && (0, yI.jsx)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: EJ
        }), (0, yI.jsxs)("div", {
          ref: RI,
          className: qI()("AccountSettingsLockable", {
            AccountSettingsLocked: rI
          }),
          "data-pad-ignore": rI || void 0,
          children: [(0, yI.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [!rI && EJ, (0, yI.jsx)(VJ.d, {})]
          }), (0, yI.jsx)(XJ.e, {
            label: (() => {
              if ((0, QJ.m)(MI)) {
                const II = (0, xI.m)(wI.code, "general:timeLeft"),
                  JI = (0, WJ.hb)(II, Date.now(), MI + QJ.k);
                return `${gI("settingsMenu:hideSocialLocation")} (${gI("general:timeLeft",{time:JI})})`
              }
              return gI("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const II = !(0, QJ.m)(MI);
              (0, YI.reportAnalyticsClick)({
                id: "social.hide_location",
                value: II ? "on" : "off"
              }), OI(!0), bJ.e.setHideSocialLocation(DI, II).then((() => {
                mI.d.set({
                  hideSocialLocationFrom: II ? Date.now() : null
                })
              })).finally((() => {
                OI(!1)
              }))
            },
            checked: (0, QJ.m)(MI),
            disabled: aI
          }), rJ && (0, yI.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, yI.jsx)("div", {
              className: "AccountSettingsLabel",
              children: gI("settingsMenu:socialLinks")
            }), JJ && (0, yI.jsx)(LJ.d, {}), !JJ && (0, yI.jsx)(UJ.c, {
              socialLinks: BI,
              editable: !0,
              userContext: DI,
              onLinksUpdated: mJ
            })]
          }), (0, yI.jsxs)("div", {
            className: "SettingBox",
            children: [(0, yI.jsx)("div", {
              className: "AccountSettingsLabel",
              children: gI(vI ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, yI.jsx)(AJ.b, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), (0, yJ.f)(DI) && (0, yI.jsxs)(yI.Fragment, {
              children: [(0, yI.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, yI.jsx)(yJ.b, {
                className: "AccountSettingsSignedInButton"
              })]
            })]
          }), null !== TI && (0, yI.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, yI.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, yI.jsx)(jJ.g, {
                tierId: TI.tier
              })
            }), (0, yI.jsx)(dJ.d, {
              showing: iI
            })]
          }), !WI && uI && (0, yI.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, yI.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, yI.jsx)(jJ.g, {
                tierId: KI.id
              })
            }), null !== jI && (0, yI.jsx)(fJ.e, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: jI,
              timeLeft: sI ? tI : void 0
            }), (0, yI.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, yI.jsxs)(EI.p, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, FI.j)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, yI.jsx)(jJ.h, {}), gI(null !== jI ? "store:upgradeToHyperRank" : CI.getKey)]
              }), null !== jI && (0, yI.jsx)(sJ.c, {
                className: "AccountSettingsHyperRankProlong"
              }), bI]
            }), (0, yI.jsx)(Ji.d, {
              ...eI
            })]
          }), WI && (0, yI.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, yI.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, yI.jsx)(jJ.g, {
                tierId: KI.id
              }), dI && (0, yI.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", dI, ")"]
              })]
            }), SI && (0, yI.jsx)(dJ.d, {
              showing: iI
            }), uI && nI && (0, yI.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, WJ.Ic)(DI.superRankInfo) && (0, yI.jsx)(YJ.e, {
                subscribable: KI.id === GJ.g.id,
                days: cI.product.days,
                price: cI.price,
                buying: NI,
                onBuyDays: () => {
                  VI(cI.id, "accountSettings")
                }
              }), bI]
            }), AI && (0, yI.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: gI(AI)
            }), (0, yI.jsx)(Ji.d, {
              ...eI
            })]
          }), (0, yI.jsx)(Ii.c, {}), (0, yI.jsx)(BJ, {
            showing: iI
          }), oI.featureFlags.useSocialFeatures && (0, yI.jsx)(Hi, {
            showing: iI
          }), (0, yI.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, yI.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, yI.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: gI(Zi(zI, vI))
              }), (0, kI.isDiscordClient)() && (0, yI.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: gI("auth:discordActivityKickWarning")
              }), (0, yI.jsx)(ki, {
                showing: iI
              })]
            }), (0, yI.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: gI(zI ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function Zi(II, JI) {
      return II ? JI ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    iI(38804);
    var Ki = iI(38810),
      yi = iI(5349),
      ci = iI(1612),
      ni = iI(1991),
      Ci = iI(38822),
      Fi = iI(38795),
      Ni = iI(38826),
      Ai = iI(38844);
    const Vi = [.8, .9, 1, 1.1, 1.25],
      bi = (0, pI.memo)((function(II) {
        let {
          inGame: JI
        } = II;
        const {
          t: iI,
          selectedLanguage: pI
        } = (0, xI.D)(), {
          clientEscMenuOptions: rI,
          showDebugOverlay: EI,
          isTouchScreen: gI
        } = (0, mI.o)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), wI = (0, uJ.m)("hideCoordinates"), MI = (0, Ci.g)();
        let uI = "settingsMenu:showCoordinates",
          kI = "settingsMenu:showChunkCoordinates";

        function eI(II) {
          const JI = new Intl.DisplayNames([II], {
            type: "language"
          }).of(II);
          return JI.charAt(0).toUpperCase() + JI.slice(1)
        }
        return wI && (uI = "settingsMenu:showCoordinatesHidden", kI = "settingsMenu:showChunkCoordinatesHidden"), (0, yI.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [JI && oI.featureFlags.canUseInviteLinks && (0, yI.jsxs)("div", {
            className: "SettingBox",
            children: [(0, yI.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: iI("settingsMenu:inviteLink")
            }), (0, yI.jsx)(Ki.f, {})]
          }), (0, yI.jsxs)("div", {
            className: "SettingBox",
            children: [(0, yI.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: iI("settingsMenu:language")
            }), (0, yI.jsx)(yi.e, {
              options: Object.entries(xI.k).map((II => {
                let [JI, iI] = II;
                return {
                  label: (0, yI.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, yI.jsx)("img", {
                      src: iI.flagImg,
                      alt: "flag"
                    }), (0, yI.jsxs)("span", {
                      children: [eI(JI), " ", (0, yI.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", JI, ")"]
                      })]
                    })]
                  }),
                  value: JI
                }
              })),
              value: pI.code,
              onChange: II => {
                ci.i.get().setCurrentLanguage(II.value)
              }
            })]
          }), (0, yI.jsx)(XJ.i, {
            label: iI("settingsMenu:uiSize"),
            options: Vi.map((II => ({
              value: String(II),
              label: `${Math.round(100*II)}%`
            }))),
            value: String(rI.uiSize),
            onChange: II => {
              mI.d.setClientEscMenuOptions({
                uiSize: Number(II)
              })
            },
            circleInfoText: iI("settingsMenu:uiSizeInfo")
          }), JI && gI && (0, Ai.b)() && (0, yI.jsx)(Ni.b, {}), !(0, oI.isMobileApp)() && (0, ni.j)() && oI.featureFlags.useForceRotateForceFullscreenOverlay && (0, yI.jsx)(XJ.e, {
            label: iI("settingsMenu:disableFullscreenMode"),
            checked: rI.disableFullscreen,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                disableFullscreen: II
              })
            }
          }), (0, yI.jsx)(XJ.e, {
            label: iI(uI),
            checked: rI.showCoordinates,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                showCoordinates: II
              })
            },
            disabled: wI
          }), (0, yI.jsx)(XJ.e, {
            label: iI(kI),
            checked: rI.showChunkCoordinates,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                showChunkCoordinates: II
              })
            },
            disabled: wI
          }), (0, yI.jsx)(XJ.e, {
            label: iI("settingsMenu:showFps"),
            checked: rI.showFPS,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                showFPS: II
              })
            }
          }), (0, yI.jsx)(XJ.e, {
            label: iI("settingsMenu:disableBunnyHopping"),
            checked: rI.disableBunnyHopping,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                disableBunnyHopping: II
              })
            }
          }), "site" !== MI && (0, yI.jsx)(XJ.e, {
            label: iI("settingsMenu:showChat"),
            checked: null === MI && rI.showChat,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                showChat: II
              })
            },
            disabled: null !== MI,
            note: (0, Fi.g)(MI, iI)
          }), (0, yI.jsx)(XJ.e, {
            label: iI("settingsMenu:showDebugOverlay"),
            checked: EI,
            onClick: II => {
              mI.d.set({
                showDebugOverlay: II
              })
            }
          }), oI.featureFlags.useSocialFeatures && (0, yI.jsx)(XJ.e, {
            label: iI("settingsMenu:showFriendOnlineToasts"),
            checked: rI.showFriendOnlineToasts,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                showFriendOnlineToasts: II
              })
            }
          }), (0, yI.jsx)(XJ.e, {
            label: iI("settingsMenu:showNewItemIndicator"),
            checked: rI.showNewItemIndicator,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                showNewItemIndicator: II
              })
            }
          }), (0, yI.jsx)(XJ.e, {
            label: iI("settingsMenu:showTeamSymbols"),
            checked: rI.showTeamSymbols,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                showTeamSymbols: II
              })
            },
            circleInfoText: iI("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      Wi = (0, pI.memo)((function() {
        const {
          t: II
        } = (0, xI.D)(), {
          soundVolume: JI,
          musicVolume: iI,
          clientEscMenuOptions: pI
        } = (0, mI.o)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, yI.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, yI.jsx)(XJ.j, {
            name: II("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: iI,
            onChange: II => {
              mI.d.set({
                musicVolume: Math.round(100 * II) / 100
              })
            },
            format: II => II.toFixed(2)
          }), (0, yI.jsx)(XJ.j, {
            name: II("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: JI,
            onChange: II => {
              mI.d.set({
                soundVolume: Math.round(100 * II) / 100
              })
            },
            format: II => II.toFixed(2)
          }), (0, yI.jsx)(XJ.e, {
            label: II("settingsMenu:showSoundDirections"),
            checked: pI.showSoundDirections,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                showSoundDirections: II
              })
            },
            circleInfoText: II("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var Gi = iI(1137),
      ji = iI(38852),
      oi = iI(3028),
      fi = iI(38857),
      si = iI(3229);
    const ti = {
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
      Si = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function Ti(II) {
      let {
        setting: JI,
        value: iI
      } = II;
      const {
        t: rI
      } = (0, xI.D)(), mI = (0, oi.b)(), [EI, gI] = (0, pI.useState)(null), [wI, MI] = (0, pI.useState)(!1), [uI, kI] = (0, pI.useState)(null);
      return (0, pI.useEffect)((() => {
        "remindersOn" === JI && (0, si.h)().then((II => {
          mI.current && kI((() => II))
        }), (II => {
          console.error("Couldn't tell whether this device can take push notifications:", II)
        }))
      }), [JI, mI]), (0, yI.jsx)(XJ.e, {
        className: qI()({
          DailyDropSettingFailed: wI
        }),
        label: rI(Si[JI].label),
        checked: null !== EI && void 0 !== EI ? EI : iI,
        note: wI ? rI("dailyDrop:settingFailed") : void 0,
        onClick: II => {
          null === EI && (gI(II), MI(!1), II && null !== uI && uI().catch((II => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", II)
          })), (0, vI.r)("daily_drop.setting", `${Si[JI].reportAs}_${II?"on":"off"}`), "remindersOn" === JI && (0, fi.k)(), (0, vI.t)("hidden" === JI ? {
            hidden: II
          } : {
            remindersOn: II
          }).catch((II => {
            console.error(`Failed to save the Lucky Skin Block's ${JI} setting:`, II), mI.current && MI(!0)
          })).finally((() => {
            mI.current && gI(null)
          })))
        }
      })
    }
    const di = (0, pI.memo)((function() {
      const {
        t: II
      } = (0, xI.D)(), {
        clientEscMenuOptions: JI
      } = (0, mI.o)(["clientEscMenuOptions"]), {
        userContext: iI
      } = (0, fI.b)(), pI = iI.dailyDrop;
      return (0, yI.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [oI.featureFlags.useSocialFeatures && (0, yI.jsx)(XJ.i, {
          label: II("notificationSettings:friendRequests"),
          options: Gi.d.map((JI => ({
            value: JI,
            label: II(ti[JI].label)
          }))),
          value: JI.friendRequestNotifications,
          onChange: II => {
            mI.d.setClientEscMenuOptions({
              friendRequestNotifications: II
            })
          },
          circleInfoText: (0, yI.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: Gi.d.map((JI => (0, yI.jsxs)("div", {
              children: [(0, yI.jsx)("b", {
                children: II(ti[JI].label)
              }), ": ", II(ti[JI].info)]
            }, JI)))
          })
        }), null !== pI && (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsx)(Ti, {
            setting: "remindersOn",
            value: pI.remindersOn
          }), (0, yI.jsx)(Ti, {
            setting: "hidden",
            value: pI.hidden
          })]
        }), (0, yI.jsx)(ji.c, {})]
      })
    }));
    var ai = iI(38592),
      Oi = iI(955),
      Yi = iI(1042),
      Ri = iI(1098),
      Qi = iI(5850),
      Ui = iI(5848),
      li = iI(784),
      vi = iI(19),
      zi = iI(38860),
      Bi = iI(38869),
      Ip = iI(38586),
      Jp = iI(38877),
      ip = iI(6994),
      pp = iI(38894),
      rp = iI(38902),
      mp = iI(38906),
      Ep = iI(32);

    function gp(II) {
      var JI, rI, EI;
      let {
        minChunkAddDist: gI,
        getValue: wI,
        onChange: MI,
        setApplySettingsCallback: uI
      } = II;
      const {
        t: kI
      } = (0, xI.D)(), {
        clientEscMenuOptions: eI
      } = (0, mI.o)(["clientEscMenuOptions", "showDistantNametags"]), PI = (0, pI.useRef)(eI.antiAliasing), LI = (0, pI.useRef)(eI.useWebGpu), [XI, HI] = (0, pI.useState)(null), [hI, ZI] = (0, pI.useState)(!1), [KI, cI] = (0, pI.useState)((() => (0, Ui.f)(oI.featureFlags.settings.canUseShaderPacks))), [nI] = (0, pI.useState)((() => mI.d.isWebGpuDefaultOff())), [CI] = (0, pI.useState)(Yi.m), [FI] = (0, pI.useState)(Ri.n), [NI] = (0, pI.useState)((() => !0 === Ep.g.getItem(DI.Nc)));
      (0, pI.useEffect)((() => {
        let II = !1;
        return (0, oI.hasUsableWebGpuAdapter)().then((async JI => {
          const iI = !JI && await (0, mp.g)();
          II || (HI(JI || iI), ZI(iI))
        })), (0, Ui.j)(oI.featureFlags.settings.canUseShaderPacks) && (0, Qi.i)().then((async JI => {
          const pI = null !== JI && await async function(II) {
            const [{
              isShaderPackActive: JI
            }, {
              loadPageShaderPackCompiler: pI
            }] = await Promise.all([iI.e(194).then((() => iI(9895))), Promise.all([iI.e(110), iI.e(187)]).then((() => iI(9864)))]);
            return JI(II, await pI())
          }(JI);
          II || cI(pI)
        })), () => {
          II = !0
        }
      }), []);
      const AI = (!(KI && !NI) || !hI) && XI,
        VI = (0, Bi.d)(eI.useWebGpu, AI, KI, nI, CI, FI),
        bI = (0, uJ.m)("lightingOverride"),
        WI = !(0, li.G)(bI);
      let GI = "settingsMenu:enableLighting";
      WI && (GI = bI ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const jI = II => {
          var JI, iI;
          const pI = null !== (JI = II.antiAliasing) && void 0 !== JI ? JI : eI.antiAliasing,
            rI = null !== (iI = II.useWebGpu) && void 0 !== iI ? iI : eI.useWebGpu,
            mI = pI !== PI.current || rI !== LI.current;
          uI(mI ? () => XJ.l : null)
        },
        fI = (0, uJ.m)("fogChunkDistanceOverride"),
        sI = (0, uJ.m)("fogBlockDistanceOverride"),
        tI = !(0, li.G)(fI) || !(0, li.G)(sI),
        SI = tI ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [TI, dI] = (0, ai.e)(gI),
        [aI, OI] = (0, rp.e)(gI),
        YI = kI("settingsMenu:chunkLoadDistanceDeviceLimit"),
        RI = Math.min(null !== (JI = wI("chunkHorizAddDist")) && void 0 !== JI ? JI : gI[0], aI),
        [QI] = (0, pI.useState)((() => (0, Ip.l)("chunkHorizAddDist"))),
        [UI] = (0, pI.useState)((() => (0, Ip.l)("chunkVertAddDist"))),
        lI = !tI && (0, Ip.c)(eI, RI);
      return (0, yI.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, yI.jsx)(XJ.j, {
          name: kI("settingsMenu:horizontalChunkLoadDistance"),
          min: gI[0],
          max: TI,
          selectableMax: aI,
          cappedNote: YI,
          cappedNoteOnPush: !0,
          formatLabel: (0, Ip.i)(aI, QI, gI),
          step: 1,
          initValue: RI,
          onChange: II => {
            !0 === wI("showFog") && II < wI("fogChunkDistance") && MI("fogChunkDistance", II), MI("chunkHorizAddDist", II, QI.toSave(II, aI, gI)), vi.p.Mx("updatedChunkLoadDist")
          },
          circleInfoText: kI("settingsMenu:chunkLoadDistanceInfo")
        }), (0, yI.jsx)(XJ.j, {
          name: kI("settingsMenu:verticalChunkLoadDistance"),
          min: gI[1],
          max: dI,
          selectableMax: OI,
          cappedNote: YI,
          cappedNoteOnPush: !0,
          formatLabel: (0, Ip.i)(OI, UI, gI),
          step: 1,
          initValue: Math.min(null !== (rI = wI("chunkVertAddDist")) && void 0 !== rI ? rI : gI[1], OI),
          onChange: II => {
            MI("chunkVertAddDist", II, UI.toSave(II, OI, gI)), vi.p.Mx("updatedChunkLoadDist")
          },
          circleInfoText: kI("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, yI.jsx)(XJ.e, {
          label: kI("settingsMenu:chunkFadeIn"),
          checked: eI.chunkFadeIn,
          onClick: II => {
            mI.d.setClientEscMenuOptions({
              chunkFadeIn: II
            })
          },
          circleInfoText: kI("settingsMenu:chunkFadeInInfo")
        }), HJ.devTools.supports("chunkBorders") && (0, yI.jsx)(XJ.e, {
          label: kI("settingsMenu:showChunkBorders"),
          checked: eI.showChunkBorders,
          onClick: II => {
            mI.d.setClientEscMenuOptions({
              showChunkBorders: II
            })
          },
          circleInfoText: kI("settingsMenu:showChunkBordersInfo")
        }), (0, yI.jsx)(XJ.e, {
          label: kI(GI),
          checked: eI.enableLighting,
          onClick: II => {
            mI.d.setClientEscMenuOptions({
              enableLighting: II
            })
          },
          disabled: WI
        }), (0, yI.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, yI.jsx)(XJ.e, {
            label: kI(SI),
            checked: eI.showFog,
            onClick: II => {
              mI.d.setClientEscMenuOptions({
                showFog: II
              })
            },
            disabled: tI,
            className: qI()({
              SettingBoxWarning: lI
            })
          }), (0, yI.jsx)(XJ.j, {
            name: kI("settingsMenu:fogChunkDistance"),
            min: gI[0],
            max: Oi.g.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (EI = eI.fogChunkDistance) && void 0 !== EI ? EI : gI[0],
            onChange: II => {
              mI.d.setClientEscMenuOptions({
                fogChunkDistance: II
              }), vi.p.Mx("fogChunkDistanceChanged", II)
            },
            circleInfoText: kI("settingsMenu:fogChunkDistanceInfo"),
            disabled: tI || !1 === wI("showFog"),
            className: qI()({
              SettingBoxWarning: lI
            })
          }), lI && (0, yI.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: kI("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, yI.jsx)(zi.e, {}), (0, yI.jsx)(XJ.e, {
          label: kI("settingsMenu:disableViewBobbing"),
          checked: eI.disableBobbing,
          onClick: II => {
            mI.d.setClientEscMenuOptions({
              disableBobbing: II
            })
          },
          circleInfoText: kI("settingsMenu:disableViewBobbingInfo")
        }), (0, yI.jsx)(XJ.e, {
          label: kI("settingsMenu:antiAliasing"),
          checked: eI.antiAliasing,
          onClick: II => {
            jI({
              antiAliasing: II
            }), (0, ip.h)("antiAliasing"), mI.d.setClientEscMenuOptions({
              antiAliasing: II
            })
          },
          circleInfoText: kI("settingsMenu:antiAliasingInfo")
        }), (0, yI.jsx)(Jp.c, {}), (0, yI.jsx)(XJ.e, {
          label: kI("settingsMenu:pixelSmoothing"),
          checked: eI.pixelSmoothing,
          onClick: II => {
            mI.d.setClientEscMenuOptions({
              pixelSmoothing: II
            })
          },
          circleInfoText: kI("settingsMenu:pixelSmoothingInfo")
        }), (0, yI.jsx)(XJ.e, {
          label: kI("settingsMenu:distantNametags"),
          checked: (0, pp.b)(),
          onClick: II => {
            mI.d.set({
              showDistantNametags: II
            })
          },
          circleInfoText: kI("settingsMenu:distantNametagsInfo")
        }), (0, yI.jsx)(XJ.e, {
          label: kI(VI.translationKey),
          checked: VI.checked,
          onClick: II => {
            jI({
              useWebGpu: II
            }), mI.d.setWebGpuSettingByToggle(II)
          },
          circleInfoText: kI("settingsMenu:newWebGpuInfo"),
          disabled: VI.disabled
        })]
      })
    }
    var wp = iI(6986),
      Mp = (iI(12483), iI(2651)),
      xp = iI(2658),
      kp = iI(822),
      ep = iI(2661),
      Pp = iI(2668),
      Dp = iI(12487),
      Lp = iI(12491),
      Xp = iI(12500),
      Hp = iI(12509),
      qp = iI(12520),
      hp = iI(12531),
      Zp = iI(12978);

    function Kp() {
      var II, JI, iI, pI;
      const rI = (0, Zp.h)(),
        mI = (0, Zp.c)();
      return (0, yI.jsx)(hp.g, {
        legacyRow: {
          rowIcons: rI,
          pinnedIcons: {
            rightOfCamera: null !== (II = null === (JI = mI.rightOfCamera) || void 0 === JI ? void 0 : JI.icon) && void 0 !== II ? II : null,
            leftEnd: null !== (iI = null === (pI = mI.leftEnd) || void 0 === pI ? void 0 : pI.icon) && void 0 !== iI ? iI : null
          }
        }
      })
    }
    const yp = [function() {
      return (0, yI.jsx)(hp.e, {
        Editor: Kp
      })
    }, Hp.e, Xp.e, function() {
      return (0, yI.jsx)(Lp.b, {})
    }, qp.d];

    function cp() {
      return (0, yI.jsx)(yI.Fragment, {
        children: yp.map(((II, JI) => (0, yI.jsx)(II, {}, JI)))
      })
    }
    var np = iI(12620),
      Cp = iI(6863);

    function Fp() {
      const {
        t: II
      } = (0, xI.D)(), {
        isTouchScreen: JI,
        clientEscMenuOptions: iI,
        gameState: rI
      } = (0, mI.o)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), gI = (0, uJ.m)("ezBridging"), wI = (0, uJ.m)("ezTowering"), MI = "inGame" !== rI || !0 === gI, uI = "inGame" !== rI || !0 === wI, [, kI] = (0, pI.useReducer)((II => II + 1), 0), eI = (0, Dp.d)(), [PI, DI] = (0, pI.useState)(Cp.e);
      return (0, yI.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [eI && (0, yI.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, yI.jsx)("div", {
            children: II("controller:settingsControlsNote")
          }), (0, yI.jsx)(EI.V, {
            onClick: () => {
              mI.d.set({
                openSettingsCategory: "controller"
              })
            },
            children: II("controller:settingsOpenController")
          })]
        }), (0, oI.isTouchscreen)() && !(0, oI.isMobile)() ? (0, yI.jsx)(yI.Fragment, {
          children: (0, yI.jsx)(XJ.e, {
            label: II("settingsMenu:useTouchControls"),
            checked: PI,
            onClick: II => {
              (0, Cp.c)(II), DI(II)
            }
          })
        }) : null, JI && (0, yI.jsx)(cp, {}), (JI || eI) && (0, yI.jsx)(np.d, {}), MI && (0, yI.jsx)(XJ.e, {
          label: II("settingsMenu:ezBridging"),
          checked: iI.ezBridging,
          onClick: II => {
            mI.d.setClientEscMenuOptions({
              ezBridging: II
            })
          },
          circleInfoText: II("settingsMenu:ezBridgingInfo")
        }), uI && (0, yI.jsx)(XJ.e, {
          label: II("settingsMenu:ezTowering"),
          checked: iI.ezTowering,
          onClick: II => {
            mI.d.setClientEscMenuOptions({
              ezTowering: II
            })
          },
          circleInfoText: II("settingsMenu:ezToweringInfo")
        }), (0, yI.jsx)(XJ.e, {
          label: II("settingsMenu:crouchToggle"),
          checked: iI.crouchIsToggle,
          onClick: II => {
            mI.d.setClientEscMenuOptions({
              crouchIsToggle: II
            })
          },
          circleInfoText: II("settingsMenu:crouchToggleInfo")
        }), (0, yI.jsx)(XJ.e, {
          label: II("settingsMenu:hideUiToggle"),
          checked: iI.hideUiIsToggle,
          onClick: II => {
            mI.d.setClientEscMenuOptions({
              hideUiIsToggle: II
            })
          },
          circleInfoText: II("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, kp.b)() && (0, yI.jsx)(XJ.j, {
          name: II("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: iI.touchscreenSensitivity,
          onChange: II => {
            mI.d.setClientEscMenuOptions({
              touchscreenSensitivity: II
            })
          }
        }), !(0, oI.isMobile)() && (0, yI.jsx)(XJ.j, {
          name: II("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: iI.mouseSensitivity,
          onChange: II => {
            mI.d.setClientEscMenuOptions({
              mouseSensitivity: II
            })
          }
        }), !(0, oI.isMobile)() && (0, yI.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, yI.jsx)("div", {
            className: "SliderText",
            children: II("settingsMenu:keyBindings")
          }), Mp.g.map((JI => (0, yI.jsx)(Np, {
            title: II(JI.name.translationKey, JI.name.params),
            defaultOpen: Mp.i.has(JI.id),
            children: JI.actions.map((II => (0, yI.jsx)(Ap, {
              noaAction: II,
              forceUpdate: kI,
              clashesWith: JI.clashesWith,
              showPadGlyph: eI
            }, II)))
          }, JI.name.translationKey))), (0, yI.jsx)(EI.Q, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, Mp.I)(), kI()
            },
            children: II("controls:resetBindings")
          })]
        })]
      })
    }

    function Np(II) {
      let {
        title: JI,
        defaultOpen: iI,
        children: rI
      } = II;
      const [mI, EI] = (0, pI.useState)(iI);
      return (0, yI.jsxs)("div", {
        className: qI()("ControlsSection", {
          Collapsed: !mI
        }),
        children: [(0, yI.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            EI(!mI)
          },
          children: [(0, yI.jsx)("div", {
            className: "ControlsSectionTitle",
            children: JI
          }), (0, yI.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), mI && (0, yI.jsx)("div", {
          className: "ControlsSectionRows",
          children: rI
        })]
      })
    }

    function Ap(II) {
      let {
        noaAction: JI,
        forceUpdate: iI,
        clashesWith: rI,
        showPadGlyph: mI
      } = II;
      const {
        t: gI
      } = (0, xI.D)(), wI = (0, Pp.d)(JI), [MI, uI] = (0, pI.useState)(!1), [kI, eI] = (0, pI.useState)("controls:clickToEnterNewBinding"), [PI, DI] = (0, pI.useState)(null), [LI, XI] = (0, pI.useState)(null), HI = (0, pI.useRef)(null);
      (0, pI.useEffect)((() => {
        MI && HI.current && HI.current.focus()
      }), [MI]);
      const hI = Mp.B[JI].filter((II => xp.g[II]));
      let ZI = null;
      const KI = [],
        cI = rI.flatMap((II => {
          var JI, iI;
          return null !== (JI = null === (iI = Mp.g.find((JI => JI.id === II))) || void 0 === iI ? void 0 : iI.actions) && void 0 !== JI ? JI : []
        }));
      for (const pI of cI) {
        if (pI === JI) continue;
        const II = Mp.B[pI];
        for (const JI of II) hI.includes(JI) && KI.push(gI(Mp.C[pI].translationKey, Mp.C[pI].params))
      }
      KI.length > 0 && (ZI = gI("controls:sharedBindingsWarning") + " ", ZI += KI.join(", "));
      const nI = () => {
          uI(!1), DI(null), eI("controls:clickToEnterNewBinding"), XI(null)
        },
        CI = () => "BindingInput_" + JI;
      return (0, yI.jsxs)(RJ.d, {
        level: 3,
        surface: "panel",
        className: qI()("ControlRow", {
          WarningBorder: null !== ZI
        }),
        children: [(0, yI.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, yI.jsxs)("div", {
            className: "ControlName",
            children: [gI(Mp.C[JI].translationKey, Mp.C[JI].params), mI && wI && (0, yI.jsx)(ep.b, {
              glyph: wI,
              className: "ControlPadGlyph"
            })]
          }), (0, yI.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, yI.jsxs)("div", {
              className: "ControlBindingsList",
              children: [hI.map((II => (0, yI.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, yI.jsx)("div", {
                  children: (0, Mp.m)(II)
                }), (0, yI.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const pI = (0, Mp.D)(JI, II);
                    pI.isError() ? XI(pI.asError().message) : XI(null), iI()
                  },
                  children: "\xd7"
                })]
              }, II))), !MI && (0, yI.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  uI(!0), XI(null)
                },
                children: (0, yI.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), MI && (0, yI.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, yI.jsxs)("div", {
                className: "InputContainer",
                children: [(0, yI.jsx)("div", {
                  className: "InputOverlay",
                  children: PI ? (0, Mp.m)(PI) : (0, yI.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: gI(kI)
                  })
                }), (0, yI.jsx)("input", {
                  ref: HI,
                  id: CI(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: II => {
                    if ("Escape" === II.code) return nI(), II.preventDefault(), void II.stopPropagation();
                    const JI = II.code;
                    xp.b.includes(JI) ? (XI(null), DI(JI)) : (XI("controls:keyIsReserved"), DI(null)), II.preventDefault(), II.stopPropagation()
                  },
                  onMouseDown: II => {
                    const JI = "Mouse" + (II.button + 1);
                    document.activeElement && document.activeElement.id === CI() ? xp.b.includes(JI) ? (XI(null), DI(JI)) : (XI("controls:keyIsReserved"), DI(null)) : eI("controls:enterNewBinding"), II.stopPropagation()
                  },
                  onBlur: () => {
                    eI("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, yI.jsx)(EI.g, {
                onPointerDown: II => {
                  II.preventDefault()
                },
                onClick: () => {
                  (0, Mp.e)(JI, PI), iI(), nI()
                },
                className: "ControlBindingAddButton",
                disabled: null === PI,
                children: gI("general:add")
              }), (0, yI.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  nI()
                },
                children: "\xd7"
              })]
            }), LI && (0, yI.jsx)("div", {
              className: "ControlBindingError",
              children: gI(LI)
            })]
          })]
        }), ZI && (0, yI.jsx)("div", {
          className: "ControlRowWarning",
          children: ZI
        })]
      })
    }
    iI(38915);
    var Vp = iI(38920),
      bp = iI(38923),
      Wp = iI(38931),
      Gp = iI(38941),
      jp = iI(38960),
      op = iI(38964),
      fp = iI(38971);
    let sp = "sky";

    function tp(II) {
      let {
        showing: JI
      } = II;
      const {
        t: iI
      } = (0, xI.D)(), {
        isTouchScreen: rI,
        gameState: gI,
        clientEscMenuOptions: wI
      } = (0, mI.o)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), MI = (0, fp.j)(), [uI, kI] = (0, pI.useState)(sp), eI = II => {
        sp = II, kI(II)
      }, [PI, DI] = (0, pI.useState)(!1);
      return (0, pI.useEffect)((() => {
        JI || DI(!1)
      }), [JI]), (0, yI.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, yI.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, yI.jsx)(jp.c, {
            className: "CrosshairPreviewStage",
            settings: MI,
            touch: rI,
            backdrop: uI,
            label: iI("crosshairSettings:preview"),
            children: (0, yI.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, yI.jsx)(Gp.d, {
                backdrop: uI,
                onChange: eI
              }), (0, yI.jsxs)(EI.V, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  DI(!0)
                },
                children: [(0, yI.jsx)(hI.d, {
                  name: "expand"
                }), " ", iI("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, yI.jsx)("div", {
          className: "SettingBox",
          children: (0, yI.jsx)(Gp.f, {
            settings: MI,
            touch: rI,
            backdrop: uI,
            onChange: fp.e
          })
        }), (0, yI.jsx)(op.b, {
          settings: MI,
          onChange: fp.e
        }), rI && (0, yI.jsx)(Lp.b, {
          note: (0, Vp.g)(rI, wI.touchActionButtons) ? iI("crosshairSettings:touchNote") : void 0
        }), (0, yI.jsx)(bp.c, {
          settings: MI,
          onChange: fp.e
        }), PI && (0, yI.jsx)(Wp.c, {
          settings: MI,
          touch: rI,
          backdrop: uI,
          onBackdrop: eI,
          inGame: "inGame" === gI,
          onChange: fp.e,
          onClose: () => {
            DI(!1)
          }
        })]
      })
    }
    var Sp = iI(1939),
      Tp = iI(8065),
      dp = iI(38974),
      ap = iI(2002),
      Op = iI(2632);
    const Yp = {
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
        icon: iI(5210).d,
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
      jk: {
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

    function Rp() {
      return Promise.all([iI.e(110), iI.e(187), iI.e(186), iI.e(140), iI.e(367)]).then((() => iI(46266))).then((II => ({
        default: II.LegacyShaderPackCategory
      })), (II => (console.error("Failed to load the shader pack settings", II), {
        default: Qp
      })))
    }

    function Qp() {
      const {
        t: II
      } = (0, xI.D)();
      return (0, yI.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: II("shaderPack:tabLoadFailed")
      })
    }
    var Up = iI(946);
    const lp = /party\s*voice/i;
    let vp = !1;

    function zp(II) {
      return Object.keys(II).some((II => II.startsWith("__reactFiber$")))
    }
    const Bp = ".LegacyMenuSideBarBody, .MenuSideBarSection";

    function Ir(II) {
      var JI;
      return (null !== (JI = II.textContent) && void 0 !== JI ? JI : "").replace(/\s+/g, " ").trim()
    }

    function Jr(II) {
      for (const JI of function(II) {
          const JI = new Set;
          for (const iI of II.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) JI.add(iI);
          for (const iI of [II, ...II.querySelectorAll(Bp)])
            for (const II of iI.children) JI.add(II);
          return [...JI]
        }(II))
        if (!zp(JI) || !JI.matches(Bp) && lp.test(Ir(JI))) return JI;
      return null
    }

    function ir(II) {
      return II.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const pr = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function rr(II) {
      const JI = document.createTreeWalker(II, NodeFilter.SHOW_TEXT, {
        acceptNode: II => {
          var JI, iI;
          return pr.has(null !== (JI = null === (iI = II.parentElement) || void 0 === iI ? void 0 : iI.tagName.toUpperCase()) && void 0 !== JI ? JI : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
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

    function mr(II, JI) {
      const iI = ir(JI).slice(0, 40) || "blank";
      return `${(ir(II.toLowerCase())||"none").slice(0,Math.max(23,Up.mb-1-iI.length))}:${iI}`.slice(0, Up.mb)
    }
    var Er = iI(38609),
      gr = (iI(38995), iI(38601)),
      wr = iI(2253),
      Mr = iI(5158),
      ur = iI(39004),
      xr = iI(39011),
      kr = iI(39014),
      er = iI(39016);

    function Pr(II, JI, iI) {
      return II.attachmentsRefused && JI > 0 ? "feedback:sentWithoutAttachments" : II.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : xr.y[iI]
    }

    function Dr(II) {
      let {
        shown: JI,
        onSent: iI
      } = II;
      const {
        t: rI
      } = (0, xI.D)(), {
        gameState: gI
      } = (0, mI.o)(["gameState"]), wI = (0, gr.m)(), [MI] = (0, pI.useState)(ur.i), {
        opened: uI
      } = MI, [kI, eI] = (0, pI.useState)(uI.kind), [PI, DI] = (0, pI.useState)(uI.categories), [LI, XI] = (0, pI.useState)(uI.severities), [HI, qI] = (0, pI.useState)(uI.text), [hI, ZI] = (0, pI.useState)(uI.game), [KI, cI] = (0, pI.useState)([]), [nI, CI] = (0, pI.useState)(!1), [FI, NI] = (0, pI.useState)(null), [AI, VI] = (0, pI.useState)(0), bI = (0, pI.useRef)(!0), WI = (0, pI.useRef)(JI);
      WI.current = JI;
      const GI = (0, pI.useRef)(!1),
        jI = (0, pI.useRef)(uI);
      jI.current = {
        kind: kI,
        categories: PI,
        severities: LI,
        text: HI,
        game: hI
      }, (0, pI.useEffect)((() => () => {
        bI.current = !1, GI.current || (0, ur.l)(jI.current, MI)
      }), [MI]);
      const oI = "bug" === kI,
        fI = PI[kI],
        sI = LI[kI],
        tI = HI.trim(),
        SI = tI.length >= wI.minTextLength,
        TI = null !== fI && SI && !nI,
        dI = "inGame" !== gI,
        aI = (0, kr.d)(),
        OI = (0, xr.t)(wI),
        YI = async () => {
          if (null === fI || !TI) return;
          CI(!0), NI(null);
          const II = hI.trim(),
            JI = {
              kind: kI,
              category: fI,
              ...null === sI ? {} : {
                severity: sI
              },
              text: tI,
              files: KI,
              ...dI && "" !== II ? {
                game: II
              } : {}
            },
            pI = jI.current;
          let rI;
          GI.current = !0, (0, ur.p)(pI, MI.owner);
          try {
            rI = await (0, gr.s)(JI)
          } catch (EI) {
            console.warn("The feedback form's report threw", EI), rI = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === rI.ok) return (0, ur.e)(pI), wr.k.showMessage({
            translationKey: Pr(rI, KI.length, kI)
          }), void iI();
          if (!bI.current || !WI.current) {
            const II = "disabled" === rI.reason ? "feedback:disabled" : (0, ur.f)(pI) ? "feedback:failedKept" : "feedback:failed";
            wr.k.showMessage({
              translationKey: II
            })
          }
          if (!bI.current) return;
          const mI = function(II, JI) {
            switch (II.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return (0, xr.x)(II.refusal, JI);
              default:
                return "feedback:failed"
            }
          }(rI, wI);
          GI.current = !1, CI(!1), NI(mI)
        }, RI = oI ? gr.f.map((II => ({
          value: II,
          label: rI(xr.h[II])
        }))) : gr.i.map((II => ({
          value: II,
          label: rI(xr.n[II])
        })));
      return (0, yI.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, yI.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: nI,
          children: (0, yI.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, yI.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, yI.jsx)(Mr.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: rI("feedback:title"),
                options: gr.j.map((II => ({
                  value: II,
                  label: rI(xr.q[II])
                }))),
                value: kI,
                onChange: eI
              })
            }), (0, yI.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, yI.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: rI("feedback:type")
              }), (0, yI.jsx)(yi.e, {
                options: RI,
                value: null !== fI && void 0 !== fI ? fI : "",
                placeholder: rI("feedback:chooseType"),
                disabled: nI,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: II => {
                  if (oI && "social" === II.value) return VI(AI + 1), void(0, er.c)(gI);
                  DI(oI ? {
                    ...PI,
                    bug: II.value
                  } : {
                    ...PI,
                    feedback: II.value
                  })
                }
              }, `${kI}-${AI}`)]
            }), (0, yI.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, yI.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: rI(xr.E[kI])
              }), (0, yI.jsx)(Mr.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: rI(xr.E[kI]),
                options: gr.o.map((II => ({
                  value: II,
                  label: rI(xr.B[kI][II])
                }))),
                value: sI,
                onChange: II => {
                  XI({
                    ...LI,
                    [kI]: II
                  })
                }
              })]
            }), dI && (0, yI.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, yI.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: rI("general:game")
              }), (0, yI.jsx)(DJ.e, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: uI.game,
                placeholderText: rI("feedback:gamePlaceholder"),
                ariaLabel: rI("feedback:gamePlaceholder"),
                onValueChange: ZI
              })]
            }), (0, yI.jsx)(DJ.e, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: wI.maxTextLength,
              defaultValue: uI.text,
              placeholderText: rI(xr.l[kI]),
              ariaLabel: rI(xr.l[kI]),
              onValueChange: qI
            }), (0, yI.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, yI.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!SI && rI("feedback:tooShort", OI), SI && null === fI && rI("feedback:chooseTypeToSend")]
              }), (0, yI.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${HI.length} / ${wI.maxTextLength}`
              })]
            }), aI && (0, yI.jsx)(kr.b, {
              files: KI,
              onChange: cI,
              limits: wI,
              disabled: nI
            }), oI && (0, yI.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: rI("feedback:playerReportNote")
            })]
          })
        }), null !== FI && (0, yI.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: rI(FI, OI)
        }), (0, yI.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, yI.jsx)(EI.g, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              YI()
            },
            disabled: !TI,
            loading: nI,
            children: rI("feedback:send")
          })
        })]
      })
    }

    function Lr(II) {
      let {
        showing: JI
      } = II;
      const [iI, rI] = (0, pI.useState)(0);
      return (0, pI.useEffect)((() => {
        JI && (0, Er.e)()
      }), [JI]), (0, yI.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, yI.jsx)(Dr, {
          shown: JI,
          onSent: () => {
            rI((II => II + 1))
          }
        }, iI)
      })
    }
    var Xr = iI(38596);
    const Hr = (0, pI.lazy)((() => iI.e(360).then((() => iI(45134))).then((II => ({
        default: II.BloxdInformation
      }))))),
      qr = (0, pI.lazy)(Rp);

    function hr(II) {
      return II ? "general" : "account"
    }
    const Zr = new Map,
      Kr = (0, pI.memo)((function(II) {
        let {
          show: JI,
          setBeforeResumeCallback: iI
        } = II;
        (0, xJ.e)();
        const {
          gameState: rI,
          openSettingsCategory: gI
        } = (0, mI.o)(["gameState", "openSettingsCategory"]), {
          userContext: wI
        } = (0, fI.b)(), {
          t: MI
        } = (0, xI.D)(), uI = (0, wJ.b)(), eI = (0, Xr.b)(), PI = (0, uJ.m)("minChunkAddDist"), LI = "inGame" === rI, [XI, HI] = (0, pI.useState)(hr(LI)), [qI, ZI] = (0, pI.useState)(null), [KI, cI] = (0, pI.useState)([]), nI = (0, pI.useRef)(function() {
          const II = new Date,
            JI = 6 * (II.getMonth() + II.getDate()) % DI.D.length;
          return [...DI.D, ...DI.D].slice(JI, JI + 6)
        }()), CI = (0, pI.useRef)(null), FI = (0, pI.useRef)(null), NI = (0, ap.h)(Sp.h, (0, Sp.c)()), AI = Object.keys(Yp).filter((II => {
          switch (II) {
            case "replayViewer":
              return LI;
            case "developerTools":
              return (0, MJ.h)(wI);
            case "texturePack":
              return oI.featureFlags.settings.canChangeTexturePack;
            case "jk":
              return oI.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return oI.featureFlags.useSocialFeatures || null !== wI.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== kI.siteUsed;
            case "controller":
              return oI.featureFlags.useControllerSupport && (NI || "controller" === XI);
            case "feedback":
              return eI;
            default:
              return !0
          }
        }));
        (0, ap.d)("toggleFullCoordinateOverlay", (() => {
          const II = (0, Ip.f)("showCoordinates") && (0, Ip.f)("showChunkCoordinates") && (0, Ip.f)("showFPS");
          (0, Ip.p)("showCoordinates", !II), (0, Ip.p)("showChunkCoordinates", !II), (0, Ip.p)("showFPS", !II), uI()
        })), (0, ap.d)("updatedChunkLoadDist", (() => {
          uI()
        })), (0, pI.useEffect)((() => {
          if (ZI(null), null === mI.d.get("openSettingsCategory")) {
            const II = (0, VI.l)() ? Zr.get(LI) : void 0;
            HI(II && AI.includes(II) ? II : hr(LI))
          }
        }), [JI]), (0, pI.useEffect)((() => {
          if (JI && FI.current) return function(II) {
            if (vp) return () => {};
            let JI = null,
              iI = null;
            const pI = () => {
                var II;
                null !== iI && (clearTimeout(iI), iI = null), null === (II = JI) || void 0 === II || II.disconnect(), JI = null
              },
              rI = () => {
                const JI = Jr(II);
                null !== JI && (vp = !0, pI(), (0, YI.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: mr(window.location.hostname, rr(JI))
                }))
              };
            return iI = setTimeout((() => {
              iI = null, rI(), vp || (JI = new MutationObserver(rI), JI.observe(II, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), pI
          }(FI.current)
        }), [JI]), (0, pI.useEffect)((() => {
          null !== gI && (HI(gI), Zr.set(LI, gI), mI.d.set({
            openSettingsCategory: null
          }))
        }), [gI, LI]), (0, pI.useLayoutEffect)((() => {
          CI.current && (CI.current.scrollTop = 0)
        }), [XI, JI]), (0, pI.useEffect)((() => {
          "updateLog" === XI && (0, PJ.d)().then(cI)
        }), [XI]), (0, pI.useEffect)((() => {
          if ((0, li.G)(PI)) return;
          const [II, JI] = (0, wp.d)(), [iI, pI] = (0, ai.e)(PI), rI = (0, Op.f)(PI[0], II, iI), mI = (0, Op.f)(PI[1], JI, pI);
          kJ.gameBridge.send("setChunkAddDistance", {
            horizontal: rI,
            vertical: mI
          })
        }), [PI]);
        const bI = (0, pI.useCallback)((async () => {
          qI && (await qI(), ZI(null))
        }), [qI]);

        function WI() {
          pJ.b.close()
        }
        return (0, pI.useEffect)((() => {
          iI((() => bI))
        }), [bI, iI]), (0, yI.jsxs)("div", {
          className: "LegacySettingsMenu Menu",
          style: JI ? {} : {
            display: "none"
          },
          children: [(0, yI.jsx)(gJ, {
            columnRef: FI,
            shown: JI,
            items: AI.map((II => {
              const JI = Yp[II].icon;
              return {
                id: II,
                faIcon: "string" === typeof JI ? JI : void 0,
                iconElement: "string" === typeof JI ? void 0 : (0, yI.jsx)(JI, {}),
                title: MI(Yp[II].displayName),
                redDot: !1
              }
            })),
            selectedItemId: XI,
            onClick: II => {
              !async function(II) {
                await bI(), HI(II), Zr.set(LI, II)
              }(II)
            }
          }), (0, yI.jsxs)("div", {
            ref: CI,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === XI && (0, yI.jsx)(qi, {
              showing: JI,
              inGame: LI
            }), "general" === XI && (0, yI.jsx)(bi, {
              inGame: LI
            }), "audio" === XI && (0, yI.jsx)(Wi, {}), "notifications" === XI && (0, yI.jsx)(di, {}), "graphics" === XI && (0, yI.jsx)(gp, {
              minChunkAddDist: null !== PI && void 0 !== PI ? PI : [2, 2],
              getValue: Ip.f,
              onChange: Ip.p,
              setApplySettingsCallback: ZI
            }), "controls" === XI && (0, yI.jsx)(Fp, {}), "crosshair" === XI && (0, yI.jsx)(tp, {
              showing: JI
            }), "controller" === XI && oI.featureFlags.useControllerSupport && (0, yI.jsx)(Dp.c, {}), oI.featureFlags.settings.canChangeTexturePack && "texturePack" === XI && (0, yI.jsx)(Tp.e, {}), oI.featureFlags.settings.canUseShaderPacks && "jk" === XI && (0, yI.jsx)(pI.Suspense, {
              fallback: null,
              children: (0, yI.jsx)(qr, {
                setApplySettingsCallback: ZI
              })
            }), "updateLog" === XI && (0, yI.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, yI.jsx)("div", {
                className: "UpdateLogsContainer",
                children: KI.map(((II, JI) => (0, yI.jsx)(eJ.c, {
                  updateLog: II,
                  index: JI,
                  close: WI
                }, JI)))
              })
            }), "information" === XI && (0, yI.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, yI.jsx)(pI.Suspense, {
                fallback: null,
                children: (0, yI.jsx)(Hr, {})
              })
            }), "alternativeDomains" === XI && (0, yI.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, yI.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: MI("settingsMenu:unblockedDomainsDescription")
              }), (0, yI.jsx)("div", {
                className: "AlternativeDomainsList",
                children: nI.current.map((II => (0, yI.jsxs)(EI.g, {
                  onClick: () => {
                    window.open(`https://${II}`)
                  },
                  children: [(0, yI.jsx)(hI.d, {
                    name: "arrow-up-right-from-square"
                  }), " ", II]
                }, II)))
              })]
            }), "replayViewer" === XI && (0, yI.jsx)(dp.d, {}), "developerTools" === XI && (0, yI.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, yI.jsx)(hJ, {
                setApplySettingsCallback: ZI
              })
            }), "feedback" === XI && (0, yI.jsx)(Lr, {
              showing: JI
            }), null !== qI && (0, yI.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, yI.jsx)(EI.g, {
                className: "SettingsMenuRightFooterButton",
                onClick: bI,
                children: MI("general:apply")
              })
            })]
          })]
        })
      }));
    var yr = iI(39033),
      cr = iI(5016),
      nr = iI(3360);
    const Cr = (0, pI.lazy)((() => (0, cr.c)((II => II.loadCharacterCustomisationUI()), (II => II.CharacterCustomisationUI))));

    function Fr(II) {
      var JI, iI, rI;
      let {
        show: mI
      } = II;
      const {
        userContext: EI
      } = (0, fI.b)(), gI = (0, GI.usePurchasesAllowed)(), wI = (0, pI.useRef)(null);
      var MI, uI;
      EI !== KJ.NULL_USER_CONTEXT && (null === (JI = wI.current) || void 0 === JI ? void 0 : JI.whamm) !== EI.whamm && (wI.current = {
        whamm: EI.whamm,
        mountKey: (null !== (MI = null === (uI = wI.current) || void 0 === uI ? void 0 : uI.mountKey) && void 0 !== MI ? MI : -1) + 1
      });
      const [xI, kI] = (0, pI.useState)("characters"), [eI, PI] = (0, pI.useState)({
        tab: "characters",
        seq: 0
      }), LI = II => {
        PI((JI => ({
          tab: II,
          seq: JI.seq + 1
        })))
      };
      (0, ap.d)("openCustomisationTab", LI);
      const XI = null !== (0, iJ.e)(),
        HI = EI.getOwnedCosmeticPacks(),
        qI = DI.qc.filter((II => "pet" === II || "aura" === II || "hands" === II || "walk" === II ? XI || (0, nr.k)(II).some((JI => JI !== `${II}_none` && (0, nr.E)(II, JI, HI))) : "cape" !== II && "nameColour" !== II || ((0, GJ.c)(EI.getPlayerRanks()) || gI || "cape" === II && (0, nr.k)(II).some((JI => !(0, nr.r)(II, JI) && (0, nr.E)(II, JI, HI)))))).join(),
        hI = (0, pI.useMemo)((() => qI.split(",")), [qI]);
      if (!mI) return null;
      const ZI = hI.map((II => ({
        id: II,
        faIcon: DI.K[II],
        title: DI.O[II],
        redDot: !1
      })));
      return (0, yI.jsxs)("div", {
        className: "Menu LegacyCharCustomisation",
        children: [(0, yI.jsx)(gJ, {
          items: ZI,
          selectedItemId: xI,
          onClick: II => {
            LI(II)
          }
        }), (0, yI.jsx)("div", {
          className: "MenuBody",
          children: (0, yI.jsx)(pI.Suspense, {
            fallback: (0, yI.jsx)(yr.e, {}),
            children: (0, yI.jsx)(Cr, {
              sections: hI,
              jump: eI,
              onSectionShown: kI
            }, null !== (iI = null === (rI = wI.current) || void 0 === rI ? void 0 : rI.mountKey) && void 0 !== iI ? iI : 0)
          })
        })]
      })
    }
    var Nr = iI(39137),
      Ar = iI(4394);
    const Vr = (0, pI.lazy)((() => Promise.resolve().then((() => iI(7313))).then((II => II.inGameUiLoaded().then((() => iI.e(151).then((() => iI(46269))).then((II => ({
        default: II.LegacyLobbyLeaderboard
      }))))))))),
      br = (0, pI.lazy)((() => Promise.all([iI.e(331), iI.e(362), iI.e(368)]).then((() => iI(46272))).then((II => ({
        default: II.LegacyLobbyManageView
      })))));

    function Wr(II) {
      let {
        show: JI
      } = II;
      return JI ? (0, yI.jsx)(Gr, {}) : null
    }

    function Gr() {
      const II = (0, Ar.b)();
      return (0, yI.jsxs)(yI.Fragment, {
        children: [(0, yI.jsx)(Nr.d, {}), (0, yI.jsxs)(pI.Suspense, {
          fallback: (0, yI.jsx)("div", {
            className: "LobbyLeaderboardLoading",
            children: (0, yI.jsx)(LJ.d, {})
          }),
          children: [II && (0, yI.jsx)(br, {
            leaderboard: (0, yI.jsx)(Vr, {})
          }), !II && (0, yI.jsx)(Vr, {})]
        })]
      })
    }
    iI(4802), iI(39164);
    var jr = iI(2123),
      or = iI(4268),
      fr = iI(4824),
      sr = iI(4836),
      tr = iI(4752),
      Sr = iI(2014),
      Tr = iI(4948),
      dr = iI(4832),
      ar = iI(5166),
      Or = iI(3386),
      Yr = iI(5334),
      Rr = iI(3382),
      Qr = iI(39168),
      Ur = iI(3281),
      lr = iI(5322),
      vr = iI(5340),
      zr = iI(5301),
      Br = iI(39174),
      Im = iI(39257),
      Jm = iI(4969),
      im = iI(39266),
      pm = iI(39279),
      rm = iI(4308),
      mm = iI(4724),
      Em = iI(39283),
      gm = iI(39315);
    const wm = {
        kind: "board"
      },
      Mm = {
        display: "none"
      };
    let um = !1;
    (0, FI.s)(sr.prefetchBillingOfferings);
    const xm = (0, pI.memo)((function(II) {
      var JI;
      let {
        show: iI
      } = II;
      const {
        t: rI
      } = (0, xI.D)(), {
        userContext: EI
      } = (0, fI.b)(), gI = (0, GI.usePurchasesAllowed)(), wI = EI !== KJ.NULL_USER_CONTEXT, MI = (0, Yr.l)(EI, iI), [uI, kI] = (0, xJ.e)(), {
        page: eI,
        urlMode: PI,
        goTo: DI
      } = (0, Rr.f)(), LI = function(II) {
        return "superRank" === II.kind ? "superRank" : "pack" === II.kind ? II.pack : null
      }(eI), {
        gameState: XI
      } = (0, mI.o)(["gameState"]), HI = null !== (0, rJ.r)((0, pJ.f)()), hI = "landingPage" === XI;
      (0, Qr.b)(iI && HI && hI, "pack" === eI.kind), (0, TJ.j)(iI), (0, pm.c)(iI);
      const ZI = (0, rm.k)();
      (0, pI.useEffect)((() => {
        HI && (0, sr.prefetchBillingOfferings)()
      }), [HI]), (0, pI.useEffect)((() => {
        HI && !iI && hI && (0, Ur.v)()
      }), [HI, iI, hI]);
      const [KI, cI] = (0, pI.useState)(0), [nI, CI] = (0, pI.useState)(null), [NI, AI] = (0, pI.useState)(null), [VI, bI] = (0, pI.useState)(null), [WI, jI] = (0, pI.useState)(null), [oI, sI] = (0, pI.useState)(0), tI = (0, pI.useRef)(null), SI = (0, pI.useRef)(null), [TI, dI] = (0, pI.useState)(!1), aI = (0, pI.useRef)(null), OI = (0, pI.useRef)(null), RI = (0, pI.useRef)(null), QI = (0, pI.useRef)(!1), UI = (0, FI.B)(), lI = (0, pI.useRef)(0);

      function vI() {
        cI((II => II + 1))
      }(0, pI.useEffect)((() => {
        if (iI) {
          if (um = !0, (0, FI.i)(), UI && UI.seq !== lI.current) {
            var II;
            lI.current = UI.seq, "loginResume" !== UI.source && (0, FI.x)();
            const JI = (0, FI.b)(UI);
            PI || DI(JI), jI(null !== (II = UI.highlight) && void 0 !== II ? II : null);
            const iI = "newPlayerDeal" === UI.source || "loginResume" === UI.source && void 0 !== UI.highlight && (0, mm.d)(EI).includes(UI.highlight);
            sI((II => iI ? II + 1 : 0)), AI(null), "gift" === UI.mode && UI.giftRecipientName ? MI.choose(UI.giftRecipientName, "prefilled") : MI.clear(), "gift" !== UI.mode || UI.giftRecipientName || vI()
          }
        } else sI(0)
      }), [iI, UI]), (0, FI.z)(iI, UI, (II => {
        (0, YI.reportAnalyticsClick)({
          id: "store.open",
          value: II
        })
      }));
      const zI = (0, mm.J)(),
        BI = null !== WI && null === zI && null === (0, mm.e)((0, mm.b)(EI)) && (0, mm.d)(EI).includes(WI);
      (0, pI.useEffect)((() => {
        if (!WI) return;
        const II = setTimeout((() => {
          jI(null)
        }), BI ? 15e3 : 4e3);
        return () => {
          clearTimeout(II)
        }
      }), [WI, BI]), (0, pI.useLayoutEffect)((() => {
        if (!iI) return OI.current = null, void(RI.current = null);
        var II, JI;
        if (LI) return OI.current = LI, void(null === (II = SI.current) || void 0 === II || null === (JI = II.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === JI || JI.focus());
        const pI = tI.current;
        if (pI && OI.current) {
          const II = RI.current;
          null !== II && (pI.scrollTop = II);
          const JI = pI.querySelector(`[data-store-item="${OI.current}"]`);
          if (JI) {
            const iI = JI.getBoundingClientRect(),
              rI = pI.getBoundingClientRect();
            JI.focus({
              preventScroll: null !== II && iI.bottom > rI.top && iI.top < rI.bottom
            })
          }
          OI.current = null
        }
      }), [LI, iI]), (0, pI.useEffect)((() => {
        AI(null)
      }), [MI.query, LI]), (0, pI.useEffect)((() => {
        if (!VI) return;
        const II = setTimeout((() => {
          bI(null)
        }), 8e3);
        return () => {
          clearTimeout(II)
        }
      }), [VI]);
      const IJ = EI.superRankInfo,
        JJ = EI.getOwnedCosmeticPacks(),
        iJ = (0, Or.r)(MI.query),
        mJ = (0, Or.f)({
          mode: iJ,
          playerKnown: wI,
          superRankInfo: IJ,
          soldTierId: (0, jJ.s)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: JJ,
          packs: jr.r,
          recipient: MI.recipient
        }),
        EJ = EI.isLoggedIn();
      (0, pI.useEffect)((() => {
        if (!EJ || !iI) return;
        const II = (0, mm.d)(EI),
          JI = (0, FI.x)((JI => !0 !== JI.newPlayerDeal && !II.includes(JI.item))),
          pI = JI && (0, Or.n)(JI, jr.r);
        JI && pI && ((0, YI.reportAnalyticsClick)({
          id: "store.login_resume",
          value: JI.item
        }), (0, FI.j)(pI))
      }), [EJ, iI]);
      const gJ = iI && "gift" === iJ,
        wJ = (0, pI.useRef)(gJ);
      wJ.current = gJ;
      const MJ = "none" !== MI.recipient.status,
        uJ = (0, pI.useRef)(!1);
      (0, pI.useEffect)((() => {
        gJ ? MJ && !uJ.current && (uJ.current = !0, (0, gm.e)((() => wJ.current))) : uJ.current = !1
      }), [gJ, MJ]);
      const kJ = (0, Or.t)({
        superRankDaysLeft: mJ.superRankDaysLeft,
        openedThisSession: um || iI,
        seenNewItems: (0, FI.h)()
      });
      (0, pI.useEffect)((() => {
        (0, FI.t)(kJ)
      }), [kJ]);
      const eJ = "self" === iJ,
        PJ = (0, im.f)(iI, iI && eJ && "board" === eI.kind);
      if (!iI || !gI) return TI && dI(!1), null;
      const DJ = kI > uI && uI <= 700,
        LJ = !DJ && kI <= 420,
        XJ = "gift" === iJ ? (0, Or.j)(MI.recipient) : null,
        HJ = null !== nI,
        qJ = "gift" === iJ ? {
          name: XJ,
          cosmetics: MI.recipientCosmetics,
          gift: !0
        } : {
          name: wI && EI.getPlayerName() || null,
          cosmetics: EI.getPlayerCosmetics(),
          gift: !1
        };

      function hJ(II, JI) {
        (0, YI.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${JI?"gift":"self"}:${II}`
        }), JI && (MI.recordGift(JI.name, II), ZJ(JI))
      }

      function ZJ(II) {
        (0, Yr.h)({
          name: II.name,
          cosmetics: II.cosmetics
        }), DI(wm), bI((JI => {
          var iI;
          return {
            name: II.name,
            seq: (null !== (iI = null === JI || void 0 === JI ? void 0 : JI.seq) && void 0 !== iI ? iI : 0) + 1
          }
        }))
      }
      async function yJ(II) {
        var JI, iI;
        if (QI.current) return;
        AI(null), jI(null);
        const pI = "gift" === iJ ? {
          name: (0, Or.j)(MI.recipient),
          cosmetics: MI.recipientCosmetics
        } : null;
        if (pI && !pI.name) return void vI();
        const rI = "superRank" === II ? (0, jJ.s)(Date.now()).id : (0, or.e)(II),
          mI = (0, FI.f)();
        QI.current = !0;
        const EI = await (0, dr.g)(rI, null !== (JI = null === pI || void 0 === pI ? void 0 : pI.name) && void 0 !== JI ? JI : null, nJ.h, mI);
        if (QI.current = !1, !EI) return;
        CI(II);
        const gI = await tr.premiumCurrencyWalletStore.purchase(rI, null !== (iI = null === pI || void 0 === pI ? void 0 : pI.name) && void 0 !== iI ? iI : null, EI, mI);
        if (CI(null), gI) return gI === fr.h.rankTierNotSold && (0, TJ.e)(rI), void AI(gI);
        hJ(II, pI), pI ? (0, ar.i)(EI) : (0, Jm.b)(rI)
      }
      const cJ = qI()("Store LegacyStore", {
        StoreGift: "gift" === iJ,
        StorePortrait: DJ,
        StoreCompact: LJ
      });
      let CJ = null;
      if ("pack" === eI.kind) {
        const II = eI.pack,
          JI = mJ.packs.find((JI => JI.pack === II)),
          iI = "error" === MI.recipient.status ? MI.recipient.error : null,
          pI = null !== NI && void 0 !== NI ? NI : iI;
        CJ = (0, yI.jsx)("div", {
          ref: SI,
          className: "CosmeticShopContainer LegacyCosmeticShopContainer",
          children: (0, yI.jsx)(Tr.c, {
            pack: II,
            onBack: () => {
              DI(wm)
            },
            onPurchased: () => {
              hJ(II, null)
            },
            giftCta: JI && (0, yI.jsx)(zr.g, {
              state: "gift" === iJ ? JI.state : "needsRecipient",
              item: II,
              price: (FJ = II, "superRank" === FJ ? (0, jJ.s)(Date.now()).price : (0, or.f)(FJ)),
              busy: HJ,
              onAct: () => {
                yJ(II)
              },
              onNeedRecipient: () => {
                aI.current ? aI.current.focus() : (DI(wm), vI())
              },
              highlight: WI === II
            }),
            giftNote: pI && rI(pI),
            recipientInput: (0, yI.jsx)(vr.e, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: rI("socialBar:enterPlayerName"),
              giftRecipient: MI,
              inputRef: aI,
              text: MI.query
            }),
            onBuyForYourself: MI.clear,
            ownedPacks: JJ,
            startAsGift: "gift" === iJ,
            highlightCta: WI === II
          }, II)
        })
      }
      var FJ;
      "superRank" === eI.kind && null !== mJ.superRank && (CJ = (0, yI.jsx)("div", {
        ref: SI,
        className: qI()(cJ, "StoreDetailView"),
        children: (0, yI.jsx)(Im.e, {
          state: mJ.superRank.state,
          daysLeft: mJ.superRankDaysLeft,
          wearer: qJ,
          mode: iJ,
          giftName: XJ,
          busy: HJ,
          highlight: "superRank" === WI,
          purchaseError: NI,
          onBack: () => {
            DI(wm)
          },
          onChooseRecipient: () => {
            DI(wm), vI()
          },
          onAct: () => {
            yJ("superRank")
          }
        })
      }));
      const NJ = null === CJ;
      return NJ && !TI && dI(!0), NJ || TI ? (0, yI.jsxs)(yI.Fragment, {
        children: [CJ, (0, yI.jsxs)("div", {
          ref: tI,
          className: cJ,
          style: NJ ? void 0 : Mm,
          onScroll: II => {
            NJ && (RI.current = II.currentTarget.scrollTop)
          },
          children: [(0, yI.jsx)("div", {
            className: "StoreTopRow",
            children: (0, yI.jsx)(lr.c, {
              selfName: wI ? EI.getPlayerName() : "",
              giftRecipient: MI,
              suggestionsVersion: null !== (JI = null === VI || void 0 === VI ? void 0 : VI.seq) && void 0 !== JI ? JI : 0,
              pulseSignal: NJ ? KI : 0,
              disabled: HJ || !wI,
              self: ZI ? "menu" : "radio",
              onAskForName: vI
            })
          }), VI && (0, yI.jsxs)(RJ.d, {
            level: 3,
            className: "StoreNotice StoreNoticeGiftSent",
            onClick: () => {
              bI(null)
            },
            children: [(0, yI.jsx)(Sr.c, {
              showSignal: VI.seq
            }), Or.e, " ", rI("store:giftSent", {
              name: VI.name
            })]
          }, VI.seq), !VI && NI && (0, yI.jsx)("div", {
            className: "StoreNotice StoreNoticeError",
            children: rI(NI)
          }), eJ && PJ.claimFailed, (0, yI.jsx)(Br.c, {
            layout: mJ,
            hidden: !NJ,
            mountAtOnce: null !== OI.current,
            bundleGift: "gift" === iJ ? {
              recipientName: XJ,
              lookingUp: "pending" === MI.recipient.status,
              busy: HJ,
              onNeedRecipient: vI,
              onSent: II => {
                (0, YI.reportAnalyticsClick)({
                  id: "store.purchase_done",
                  value: "gift:superGems"
                }), ZJ({
                  name: II,
                  cosmetics: MI.recipientCosmetics
                })
              }
            } : null,
            superRankTotalDays: (0, Or.u)(IJ),
            busy: HJ,
            highlightItem: WI,
            onOpen: function(II) {
              (0, YI.reportAnalyticsClick)({
                id: "store.item_open",
                value: II
              }), DI((0, FI.d)(II))
            },
            onAct: yJ,
            onNeedRecipient: vI,
            dailyDropTile: eJ && PJ.tile,
            rankWearer: qJ,
            portrait: DJ,
            dealBanner: "self" === iJ && null !== zI && (0, yI.jsx)(Em.d, {
              view: zI,
              highlight: WI,
              scrollSignal: oI,
              onScrolledIntoView: () => {
                sI(0)
              }
            })
          }), PJ.reveal]
        })]
      }) : CJ
    }));
    var km = iI(39272);

    function em(II) {
      let {
        show: JI
      } = II;
      const iI = (0, im.f)(JI, JI);
      return (0, FI.z)(JI && iI.shown, (0, FI.B)(), (II => {
        (0, vI.r)("daily_drop.store_only_open", II)
      })), JI && iI.shown ? (0, yI.jsxs)("div", {
        className: "Store LegacyStore StoreDailyDropOnly",
        children: [iI.claimFailed, iI.tile && (0, yI.jsxs)("div", {
          className: "StoreDailyDropOnlyTile",
          children: [iI.tile, (0, yI.jsx)(km.c, {})]
        }), iI.reveal]
      }) : null
    }
    var Pm = iI(2243),
      Dm = iI(1868),
      Lm = iI(5464),
      Xm = iI(5598),
      Hm = iI(5473),
      qm = iI(5623),
      hm = iI(5605),
      Zm = iI(5649),
      Km = iI(5496),
      ym = iI(5600),
      cm = iI(5701);

    function nm() {
      const {
        t: II
      } = (0, xI.D)(), {
        state: JI
      } = (0, Km.i)(), iI = (0, Zm.k)("loaded" === JI.status ? JI.recentPlayers : []), pI = (0, Zm.n)(), rI = "loaded" === JI.status && 0 === iI.length;
      return (0, yI.jsxs)(cm.c, {
        className: qI()("SocialMenuBox SocialMenuRecentPlayers", {
          SocialMenuBoxEmpty: rI
        }),
        children: [(0, yI.jsx)(hm.e, {
          label: II("recentPlayers:title"),
          meta: "loaded" === JI.status ? iI.length : void 0
        }), "loading" === JI.status && (0, yI.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, yI.jsx)(LJ.d, {})
        }), "error" === JI.status && (0, yI.jsx)("div", {
          className: "SocialMenuEmpty",
          children: II("recentPlayers:loadFailed")
        }), rI && (0, yI.jsx)("div", {
          className: "SocialMenuEmpty",
          children: II("recentPlayers:empty")
        }), iI.length > 0 && (0, yI.jsx)("div", {
          className: "PlayerRows",
          children: (0, yI.jsx)(ym.b, {
            lazyLoadedClassName: "SocialMenuRecentPlayersLazy",
            observerUpdateDeps: [iI],
            children: iI.map(((II, JI) => (0, yI.jsx)(Zm.d, {
              recentPlayer: II,
              now: pI,
              zIndex: iI.length - JI,
              source: "recently_played"
            }, II.preview.name)))
          })
        })]
      })
    }
    var Cm = iI(4314),
      Fm = iI(3098),
      Nm = iI(3205),
      Am = iI(2748),
      Vm = iI(5586),
      bm = iI(5581),
      Wm = iI(3263),
      Gm = iI(1315),
      jm = iI(1189);

    function om(II) {
      let {
        friends: JI,
        loading: iI,
        followsLeader: pI,
        showHiddenLocationWarning: rI
      } = II;
      const {
        t: mI
      } = (0, xI.D)(), {
        userContext: EI
      } = (0, fI.b)();
      return (0, yI.jsxs)(cm.c, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [rI && (0, yI.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, yI.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, yI.jsx)(hI.d, {
              name: "info-circle"
            })
          }), (0, yI.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: mI("socialBar:locationIsHidden")
          })]
        }), (0, yI.jsx)(hm.e, {
          label: (0, yI.jsxs)(yI.Fragment, {
            children: [(0, yI.jsx)(hI.d, {
              name: Am.e
            }), " ", mI("socialBar:friends")]
          }),
          meta: (0, yI.jsxs)(yI.Fragment, {
            children: [JI.length, JI.length >= (0, QJ.b)(EI.getPlayerRanks()) && (0, yI.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: mI("socialBar:limitReached")
            })]
          })
        }), iI && (0, yI.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, yI.jsx)(LJ.d, {})
        }), !iI && 0 === JI.length && (0, yI.jsx)("div", {
          className: "SocialMenuEmpty",
          children: mI("socialBar:noFriends")
        }), !iI && JI.length > 0 && (0, yI.jsx)("div", {
          className: "PlayerRows",
          children: (0, yI.jsx)(ym.b, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [JI],
            children: JI.map(((II, iI) => (0, yI.jsx)(Hm.f, {
              playerSocialPreview: II,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: II => {
                Pm.d.removeFriendFromState(II)
              },
              zIndex: JI.length - iI,
              children: (0, yI.jsx)(Hm.b, {
                friend: II,
                followsLeader: pI,
                analyticsSurface: "social_menu"
              })
            }, `${II.name}_${II.isError}`)))
          })
        })]
      })
    }

    function fm(II) {
      let {
        show: JI
      } = II;
      return JI ? (0, yI.jsx)(sm, {}) : null
    }

    function sm() {
      const {
        t: II
      } = (0, xI.D)(), {
        followsLeader: JI,
        partyInformation: iI
      } = (0, sI.n)(), {
        loading: rI,
        friends: gI,
        requests: wI,
        invites: MI,
        sameNetwork: uI
      } = (0, Pm.l)(), {
        hideSocialLocationFrom: kI
      } = (0, mI.o)(["hideSocialLocationFrom"]), eI = Gm.l && (0, QJ.m)(kI), [PI, DI] = (0, pI.useState)(Wm.j);
      (0, pI.useEffect)((() => {
        (0, Wm.d)()
      }), []);
      const LI = wI.map((II => II.name)),
        {
          state: XI,
          recentRequesters: HI
        } = (0, Km.i)(),
        ZI = new Map([...("loaded" === XI.status ? XI.recentPlayers : []).map((II => [II.preview.name, II])), ...HI.map((II => [II.name, II]))]),
        cI = (0, jm.e)("(min-width: 600px) and (orientation: landscape)") && (0, KI.q)() && !(0, TI.c)(),
        nI = (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsxs)(cm.c, {
            className: "SocialMenuBox SocialMenuParty",
            children: [(0, yI.jsx)(hm.e, {
              label: II("socialBar:party")
            }), (0, yI.jsx)(Lm.b, {}), !(0, TI.c)() && (0, yI.jsx)(Xm.e, {
              title: II("socialBar:inviteFriendsToParty"),
              players: (0, Xm.h)(gI, iI),
              areFriends: !0,
              surface: "party_box",
              shownBeforeMore: 3
            })]
          }), Gm.l && !rI && uI.length > 0 && (0, yI.jsxs)(cm.c, {
            className: "SocialMenuBox SocialMenuSameNetwork",
            children: [(0, yI.jsx)(hm.e, {
              label: (0, yI.jsxs)(yI.Fragment, {
                children: [(0, yI.jsx)(hI.d, {
                  name: "wifi"
                }), " ", II("socialBar:sameNetwork")]
              }),
              meta: uI.length
            }), (0, yI.jsx)(qm.d, {
              players: uI,
              friends: gI,
              followsLeader: JI
            })]
          })]
        }),
        CI = (0, yI.jsx)(om, {
          friends: gI,
          loading: rI,
          followsLeader: JI,
          showHiddenLocationWarning: eI
        });
      return (0, yI.jsx)("div", {
        className: "SocialMenu",
        children: (0, yI.jsxs)("div", {
          className: qI()("SocialMenuInner", {
            SocialMenuFriendsOwnColumn: cI
          }),
          children: [cI && (0, yI.jsx)("div", {
            className: "SocialMenuColumn",
            children: CI
          }), (0, yI.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [cI && nI, (0, yI.jsxs)(cm.c, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, yI.jsx)(hm.e, {
                label: II("socialBar:addFriend")
              }), (0, yI.jsx)(bm.e, {
                analyticsValue: "social_menu"
              }), (0, yI.jsx)(Vm.b, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), MI.length > 0 && (0, yI.jsxs)(cm.c, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, yI.jsx)(hm.e, {
                label: II("socialBar:invites"),
                meta: MI.length
              }), MI.map((JI => (0, yI.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, yI.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, yI.jsx)(Cm.e, {
                    invite: JI
                  })
                }), (0, yI.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, yI.jsx)(Cm.h, {
                    invite: JI
                  })
                }), (0, yI.jsx)(EI.p, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, Fm.d)(JI)
                  },
                  analyticsClick: (0, Fm.g)(JI, !0, "social_menu"),
                  children: "playRequest" === JI.destination.kind ? II("general:accept") : II("general:join")
                }), (0, yI.jsx)(Dm.g, {
                  tooltipInner: (0, yI.jsx)(yI.Fragment, {
                    children: II("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, yI.jsx)(EI.k, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === PI || void 0 === PI ? void 0 : PI.kind) && PI.inviteId === JI.id,
                    onClick: () => {
                      Pm.d.declineInvite(JI.id)
                    },
                    analyticsClick: (0, Fm.g)(JI, !1, "social_menu"),
                    children: (0, yI.jsx)(hI.d, {
                      name: "xmark"
                    })
                  })
                })]
              }, JI.id)))]
            }), (0, yI.jsxs)(cm.c, {
              className: qI()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !rI && 0 === wI.length
              }),
              children: [(0, yI.jsx)(hm.e, {
                label: (0, yI.jsxs)(yI.Fragment, {
                  children: [(0, yI.jsx)(hI.d, {
                    name: Am.i
                  }), " ", II("socialBar:requests")]
                }),
                meta: (0, yI.jsxs)(yI.Fragment, {
                  children: [wI.length, wI.length === QJ.q && (0, yI.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: II("socialBar:limitReached")
                  })]
                })
              }), rI && (0, yI.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, yI.jsx)(LJ.d, {})
              }), !rI && 0 === wI.length && (0, yI.jsx)("div", {
                className: "SocialMenuEmpty",
                children: II("socialBar:noFriendRequests")
              }), !rI && wI.length > 0 && (0, yI.jsx)("div", {
                className: "PlayerRows",
                children: (0, yI.jsx)(ym.b, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [wI],
                  children: wI.map(((JI, iI) => {
                    const pI = ZI.get(JI.name);
                    return (0, yI.jsxs)(Hm.f, {
                      playerSocialPreview: JI,
                      zIndex: wI.length - iI,
                      padDefaultFocus: (0, Wm.g)(PI, JI.name, iI),
                      status: pI && (0, yI.jsx)(Zm.c, {
                        gameNameWithVariation: pI.gameNameWithVariation,
                        isPrivateLobby: pI.isPrivateLobby
                      }),
                      children: [(0, yI.jsx)(Dm.g, {
                        tooltipInner: (0, yI.jsx)(yI.Fragment, {
                          children: II("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, yI.jsx)(EI.g, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            DI((0, Wm.f)(LI, iI)), (0, Nm.f)(JI.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, yI.jsx)(hI.d, {
                            name: "check"
                          })
                        })
                      }), (0, yI.jsx)(Dm.g, {
                        tooltipInner: (0, yI.jsx)(yI.Fragment, {
                          children: II("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, yI.jsx)(EI.k, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            DI((0, Wm.f)(LI, iI)), (0, Nm.f)(JI.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, yI.jsx)(hI.d, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${JI.name}_${JI.isError}`)
                  }))
                })
              })]
            }), (0, yI.jsx)(nm, {})]
          }), !cI && (0, yI.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [nI, CI]
          })]
        })
      })
    }
    var tm = iI(5251),
      Sm = iI(3269),
      Tm = iI(5405),
      dm = iI(39323),
      am = iI(39331),
      Om = iI(1222),
      Ym = iI(5220),
      Rm = iI(39326);

    function Qm(II) {
      let {
        view: JI,
        claiming: iI,
        tabs: pI
      } = II;
      const {
        t: rI
      } = (0, xI.D)(), {
        userContext: mI
      } = (0, fI.b)(), {
        config: EI,
        state: gI,
        tier: wI,
        xpIntoTier: MI,
        xpForNextTier: uI,
        placeholder: kI
      } = JI, eI = Date.now(), PI = (0, Tm.s)(JI, eI), DI = wI >= EI.tierCount, LI = !kI && PI && !DI && uI > 0, XI = uI > 0 && !DI ? Math.min(100, MI / uI * 100) : 100, HI = (0, Tm.i)(JI, eI);
      return (0, yI.jsxs)("header", {
        className: qI()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== pI
        }),
        children: [(0, yI.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, yI.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, yI.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: rI("seasonPass:titleSeason", {
                season: (0, RI.I)(rI, gI.seasonId)
              })
            }), (0, yI.jsx)(Dm.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, yI.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, yI.jsx)("li", {
                  children: rI("seasonPass:infoEarnXp", {
                    xp: am.d
                  })
                }), (0, yI.jsx)("li", {
                  children: rI("seasonPass:infoTiers", {
                    xp: EI.xpPerTier,
                    tiers: EI.tierCount
                  })
                }), (0, yI.jsx)("li", {
                  children: rI("seasonPass:infoTracks")
                }), (0, yI.jsx)("li", {
                  children: rI("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, yI.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, yI.jsx)(hI.d, {
              name: "hourglass"
            }), " ", PI ? rI("seasonPass:endsIn", {
              time: (0, Ym.d)((JI.endsAtMs - eI) / 6e4)
            }) : (0, RI.d)(JI.claimEndsAtMs, rI, eI)]
          })]
        }), (0, yI.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, yI.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, yI.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: rI("seasonPass:tier"),
              "aria-label": kI ? void 0 : `${rI("seasonPass:tier")} ${wI}`,
              children: !kI && wI
            }), (0, yI.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": kI ? void 0 : Math.round(XI),
              "aria-busy": kI,
              children: [(0, yI.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${XI}%`
                }
              }), (0, yI.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!kI && DI && rI("seasonPass:passComplete"), LI && rI("seasonPass:xpProgress", {
                  xp: MI,
                  xpForNextTier: uI
                })]
              })]
            }), LI && (0, yI.jsxs)(yI.Fragment, {
              children: [(0, yI.jsx)(hI.d, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, yI.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: wI + 1
              })]
            })]
          }), (0, yI.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [PI && !DI && HI && (0, yI.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, yI.jsx)(hI.d, {
                name: "angles-up"
              }), " ", rI("seasonPass:xpBoostActive", {
                multiplier: HI.multiplier,
                time: (0, Ym.d)(Math.ceil((HI.endsAtMs - eI) / 6e4))
              })]
            }), PI && !DI && !HI && (0, yI.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: rI("seasonPass:playToEarn")
            }), mI.type === Om.c.ANONYMOUS && (0, yI.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: rI("seasonPass:logInToKeep")
            })]
          })]
        }), (0, yI.jsx)(Rm.b, {
          count: JI.claimable.length,
          claiming: iI
        }), null !== pI && (0, yI.jsx)(Mr.c, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: rI("seasonPass:title"),
          options: [{
            value: "pass",
            label: rI("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${rI("seasonPass:giftingTab")}`
          }],
          value: pI.value,
          onChange: pI.onChange,
          padTabs: "2"
        })]
      })
    }
    var Um = iI(5273),
      lm = iI(5131),
      zm = iI(39336),
      Bm = iI(39357),
      IE = iI(4334),
      JE = iI(39349);

    function iE(II) {
      let {
        view: JI
      } = II;
      const {
        t: iI,
        selectedLanguage: rI
      } = (0, xI.D)(), {
        config: mI,
        state: gI
      } = JI, wI = mI.tierCount, MI = (0, Tm.s)(JI) ? (0, tm.h)(mI, gI.xp, wI) : null, [uI, kI] = (0, pI.useState)(null), eI = (0, pI.useRef)(!0);
      if ((0, pI.useEffect)((() => (eI.current = !0, () => {
          eI.current = !1
        })), []), null === MI && null === uI) return null;
      return (0, yI.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, yI.jsx)(Dm.g, {
          tooltipInner: (0, yI.jsx)("div", {
            className: "CircleInfoTooltip",
            children: iI(gI.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, yI.jsx)(EI.p, {
            loading: null !== uI,
            onClick: () => {
              null !== MI && null === uI && (async II => {
                const JI = (0, tm.f)(mI, {
                  tier: wI,
                  track: gI.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, JE.d)(iI, rI.code, JI, wI, II)) return;
                kI(II);
                const pI = await (0, JE.e)(wI, II);
                eI.current && kI(null), null !== pI && wr.k.showMessage({
                  translationKey: pI
                })
              })(MI)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${wI}:${MI}`
            },
            children: (0, yI.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [iI("seasonPass:unlockAll"), (0, yI.jsx)("span", {
                children: "\xb7"
              }), (0, yI.jsx)(IE.b, {
                amount: null !== MI && void 0 !== MI ? MI : uI
              })]
            })
          })
        })
      })
    }
    var pE = iI(39366),
      rE = iI(2028),
      mE = iI(7232),
      EE = iI(39372),
      gE = iI(39379);

    function wE(II) {
      var JI, iI;
      let {
        view: rI,
        claimingKeys: mI,
        hyperWaitingCount: EI,
        onClaim: gI,
        hidden: wI = !1
      } = II;
      const {
        t: MI
      } = (0, xI.D)(), uI = (0, pI.useRef)(null), kI = (0, pI.useRef)(null);
      (0, rE.d)(kI);
      const {
        config: eI,
        tier: PI,
        xpIntoTier: DI,
        xpForNextTier: LI,
        state: XI
      } = rI, HI = (0, fI.b)().userContext.getOwnedCosmeticPacks(), hI = (0, Tm.s)(rI), ZI = (0, Bm.l)(XI.hasHyperRank, hI), KI = (0, pI.useRef)(!1);
      (0, pI.useLayoutEffect)((() => {
        rI.placeholder || (KI.current = !1)
      }), [rI.placeholder]);
      const cI = null !== (JI = null === (iI = rI.claimable[0]) || void 0 === iI ? void 0 : iI.tier) && void 0 !== JI ? JI : Math.min(PI + 1, eI.tierCount),
        {
          drawn: nI,
          allDrawn: CI,
          show: FI,
          showAll: NI
        } = (0, mE.j)(eI.tierCount, ME, wI),
        AI = (0, pI.useRef)(null);
      (0, pI.useLayoutEffect)((() => {
        const II = uI.current;
        if (!KI.current) {
          const JI = II.querySelector(`[data-tier="${cI}"]`).getBoundingClientRect(),
            iI = II.getBoundingClientRect();
          II.scrollLeft += JI.left - iI.left - .3 * II.clientWidth, II.scrollTop += JI.top - iI.top - .3 * II.clientHeight, AI.current = {
            left: II.scrollLeft,
            top: II.scrollTop
          }
        }
        CI || FI((0, mE.d)(II, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [cI, rI.placeholder]), (0, pI.useLayoutEffect)((() => {
        if (CI) return;
        const II = uI.current;
        return (0, mE.g)(II, (() => {
          FI((0, mE.d)(II, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [CI, FI]), (0, pI.useEffect)((() => {
        const II = uI.current;

        function JI(JI) {
          KI.current = !0, Math.abs(JI.deltaY) <= Math.abs(JI.deltaX) || II.scrollWidth <= II.clientWidth || (JI.preventDefault(), II.scrollLeft += JI.deltaY)
        }
        return II.addEventListener("wheel", JI, {
          passive: !1
        }), () => {
          II.removeEventListener("wheel", JI)
        }
      }), []);
      const VI = LI > 0 ? DI / LI : 1;
      return (0, yI.jsxs)("div", {
        className: qI()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !XI.hasHyperRank
        }),
        style: wI ? EE.d : void 0,
        children: [(0, yI.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, yI.jsxs)("div", {
            className: qI()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !XI.hasHyperRank || ZI
            }),
            ref: kI,
            children: [(0, yI.jsx)(lm.e, {
              track: "hyper",
              name: MI("seasonPass:hyperTrack"),
              locked: !XI.hasHyperRank
            }), (0, yI.jsx)(Bm.e, {
              waitingCount: EI,
              hasHyperRank: XI.hasHyperRank,
              accruing: hI
            })]
          }), (0, yI.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, yI.jsx)(lm.e, {
              track: "free",
              name: MI("seasonPass:freeTrack")
            })
          })]
        }), (0, yI.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: uI,
          onPointerDown: () => {
            KI.current = !0
          },
          onScroll: II => {
            const JI = AI.current,
              {
                scrollLeft: iI,
                scrollTop: pI
              } = II.currentTarget;
            CI || (null === JI || void 0 === JI ? void 0 : JI.left) === iI && JI.top === pI || NI()
          },
          children: (0, yI.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [eI.tiers.map((II => {
              const JI = II.tier,
                iI = function(II, JI, iI) {
                  if (II <= JI) return "reached";
                  return iI && II === JI + 1 ? "earning" : "locked"
                }(JI, PI, hI),
                pI = "earning" === iI,
                EI = JI === eI.tierCount,
                wI = (0, gE.b)(JI, PI, eI.tierCount, hI, VI);
              return (0, yI.jsx)(uE, {
                tierRewards: II,
                final: EI,
                drawTiles: EI || JI >= nI.from && JI <= nI.to,
                nodeState: iI,
                roadFillLeft: wI.left,
                roadFillRight: wI.right,
                progress: pI ? VI : 0,
                freeState: rI.tileState({
                  tier: JI,
                  track: "free"
                }),
                hyperState: rI.tileState({
                  tier: JI,
                  track: "hyper"
                }),
                freeClaiming: mI.has((0, Tm.v)({
                  tier: JI,
                  track: "free"
                })),
                hyperClaiming: mI.has((0, Tm.v)({
                  tier: JI,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, RI.i)(eI, {
                  tier: JI,
                  track: "free"
                }, HI),
                hyperOwnedSuperGems: (0, RI.i)(eI, {
                  tier: JI,
                  track: "hyper"
                }, HI),
                hasHyperRank: XI.hasHyperRank,
                onClaim: gI
              }, JI)
            })), !rI.placeholder && (0, yI.jsx)(iE, {
              view: rI
            })]
          })
        })]
      })
    }
    const ME = 2;
    const uE = (0, pI.memo)((function(II) {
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
      return (0, yI.jsxs)("div", {
        className: qI()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: iI
        }),
        "data-tier": LI,
        children: [(0, yI.jsx)(eE, {
          tier: LI,
          track: "hyper",
          reward: pI ? JI.hyper : null,
          tileState: MI,
          claiming: xI,
          ownedSuperGems: eI,
          hyperMark: kE(PI, MI),
          final: iI,
          onClaim: DI
        }), (0, yI.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, yI.jsx)(xE, {
            side: "left",
            fill: mI
          }), (0, yI.jsx)(xE, {
            side: "right",
            fill: EI
          }), (0, yI.jsx)(pE.d, {
            tier: LI,
            state: rI,
            progress: gI
          })]
        }), (0, yI.jsx)(eE, {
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

    function xE(II) {
      let {
        side: JI,
        fill: iI
      } = II;
      return (0, yI.jsx)("span", {
        className: qI()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === JI,
          SeasonPassTrackRoadRight: "right" === JI,
          SeasonPassTrackRoadFilled: iI >= 1
        }),
        children: iI > 0 && iI < 1 && (0, yI.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": iI
          }
        })
      })
    }

    function kE(II, JI) {
      return II ? null : "claimed" === JI ? "bolt" : "padlock"
    }

    function eE(II) {
      let {
        tier: JI,
        track: iI,
        reward: pI,
        tileState: rI,
        claiming: mI,
        ownedSuperGems: EI,
        hyperMark: gI,
        final: wI,
        onClaim: MI
      } = II;
      const {
        t: uI
      } = (0, xI.D)();
      return pI ? (0, yI.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${iI}`,
        children: (0, yI.jsx)(Um.c, {
          reward: pI,
          tileState: rI,
          track: iI,
          size: "large",
          onClaim: () => {
            MI({
              tier: JI,
              track: iI
            })
          },
          claiming: mI,
          hyperMark: gI,
          ownedSuperGems: EI,
          onPreview: () => {
            (0, zm.n)(pI, {
              tier: JI,
              track: iI
            })
          },
          children: wI && (0, yI.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: uI("seasonPass:finalReward")
          })
        })
      }) : (0, yI.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${iI}`
      })
    }
    var PE = iI(5422),
      DE = iI(39388),
      LE = iI(39403);

    function XE(II) {
      let {
        show: JI
      } = II;
      const {
        keys: iI,
        shownKey: pI
      } = (0, EE.e)(JI);
      return (0, yI.jsx)(yI.Fragment, {
        children: iI.map((II => (0, yI.jsx)(HE, {
          show: II === pI
        }, II)))
      })
    }

    function HE(II) {
      let {
        show: JI
      } = II;
      const {
        t: iI
      } = (0, xI.D)(), rI = (0, iJ.d)();
      (0, pI.useEffect)((() => JI ? zm.h : void 0), [JI]);
      const [mI, EI] = (0, Sm.d)((II => {
        (0, YI.reportAnalyticsClick)({
          id: "season_pass.open",
          value: II
        })
      })), {
        userContext: gI
      } = (0, fI.b)(), wI = "loaded" === rI.status ? rI.view : "noSeason" === rI.status ? null : (0, dm.e)(gI.getPlayerRanks().includes("hyper"));
      return (0, yI.jsxs)("div", {
        className: "SeasonPassScreen",
        style: JI ? void 0 : EE.d,
        children: [null === wI && "loading" === rI.status && (0, yI.jsx)(LJ.d, {}), null === wI && "error" === rI.status && (0, yI.jsx)(qE, {}), "noSeason" === rI.status && (0, yI.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, yI.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, RI.e)(iI)
          })
        }), null !== wI && (0, yI.jsx)(ZE, {
          show: JI,
          view: wI,
          claimingKeys: "loaded" === rI.status ? rI.claimingKeys : hE,
          loadFailed: "error" === rI.status,
          tab: mI,
          onTabChange: EI
        })]
      })
    }

    function qE() {
      const {
        t: II
      } = (0, xI.D)();
      return (0, yI.jsx)(LE.d, {
        message: II("seasonPass:errorLoad"),
        onRetry: () => {
          iJ.c.retry()
        }
      })
    }
    const hE = new Set;

    function ZE(II) {
      let {
        show: JI,
        view: iI,
        claimingKeys: rI,
        loadFailed: mI,
        tab: EI,
        onTabChange: gI
      } = II;
      const wI = iI.config.gifting,
        MI = null !== wI && "gifting" === EI,
        uI = iI.config.tiers.filter((II => "needsHyper" === iI.tileState({
          tier: II.tier,
          track: "hyper"
        }))).length,
        xI = rI.size > 0,
        kI = (0, PE.x)(),
        eI = (0, pI.useRef)({
          view: iI,
          itemsEnabled: kI
        });
      eI.current = {
        view: iI,
        itemsEnabled: kI
      };
      const PI = (0, pI.useCallback)((II => {
          const {
            view: JI,
            itemsEnabled: iI
          } = eI.current, pI = (0, tm.f)(JI.config, II);
          null !== pI && (0, Tm.t)(pI, JI, iI) ? (0, zm.n)(pI, II) : function(II) {
            iJ.c.claim(II).catch((II => {
              console.error("Failed to claim season pass reward", II)
            }))
          }(II)
        }), []),
        {
          keys: DI,
          shownKey: LI
        } = (0, EE.e)(!MI && !mI);
      return (0, yI.jsxs)("div", {
        className: qI()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: MI,
          SeasonPassScreenPlaceholder: iI.placeholder
        }),
        children: [(0, yI.jsx)(Qm, {
          view: iI,
          claiming: xI,
          tabs: null !== wI ? {
            value: EI,
            onChange: gI
          } : null
        }), MI && (0, yI.jsx)(DE.d, {
          seasonId: iI.state.seasonId,
          config: wI,
          accruing: (0, Tm.s)(iI)
        }, iI.state.seasonId), !MI && mI && (0, yI.jsx)(qE, {}), DI.map((II => {
          const mI = !JI || II !== LI;
          return (0, yI.jsxs)(pI.Fragment, {
            children: [(0, yI.jsx)(wE, {
              view: iI,
              claimingKeys: rI,
              hyperWaitingCount: uI,
              onClaim: PI,
              hidden: mI
            }), (0, yI.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: mI ? EE.d : void 0,
              children: [(0, yI.jsx)(Rm.b, {
                count: iI.claimable.length,
                claiming: xI
              }), (0, yI.jsx)(Bm.e, {
                waitingCount: uI,
                hasHyperRank: iI.state.hasHyperRank,
                accruing: (0, Tm.s)(iI)
              })]
            })]
          }, II)
        }))]
      })
    }
    const KE = () => Promise.all([iI.e(271), iI.e(315), iI.e(269), iI.e(321), iI.e(358), iI.e(366), iI.e(359)]).then((() => iI(46256))),
      yE = (0, JJ.c)() ? {
        Label: (0, pI.lazy)((() => KE().then((II => ({
          default: II.LegacyAchievementsTabLabel
        }))))),
        Shown: (0, pI.lazy)((() => KE().then((II => ({
          default: II.LegacyAchievementsTabShown
        }))))),
        Body: (0, pI.lazy)(KE)
      } : null,
      cE = II => {
        let {
          action: JI,
          padAction: iI
        } = II;
        const {
          isTouchScreen: pI
        } = (0, mI.o)(["isTouchScreen"]), rI = (0, VI.D)();
        return pI && !rI ? null : (0, yI.jsx)(AI.d, {
          className: "EverythingMenuTabKey",
          noaAction: JI,
          padHidesKey: !0,
          padMenuShortcut: iI
        })
      },
      nE = (0, pI.memo)((function() {
        const {
          t: II
        } = (0, xI.D)(), {
          gameState: JI,
          crosshairGameView: iI,
          everythingMenuOverLoadingScreen: HI
        } = (0, mI.o)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen"]), hI = (0, rJ.r)((0, pJ.f)()), {
          userContext: ZI
        } = (0, fI.b)(), KI = (0, iJ.e)(), cI = (0, GI.usePurchasesAllowed)(), AI = (0, FI.C)(), {
          view: VI
        } = (0, vI.w)(), sI = "dot" === AI || null === AI && "ready" === (null === VI || void 0 === VI ? void 0 : VI.kind), tI = (II, JI) => (0, yI.jsx)(cE, {
          action: II,
          padAction: JI
        }), [SI, TI] = (0, pI.useState)(null), [dI, JJ] = (0, pI.useState)(null), EJ = (0, pI.useRef)(null), [gJ, wJ] = (0, pI.useState)(null);
        var MJ;
        MJ = gJ, (0, pI.useLayoutEffect)((() => {
          const II = null === MJ || void 0 === MJ ? void 0 : MJ.parentElement,
            JI = null === II || void 0 === II ? void 0 : II.querySelector(":scope > .EverythingMenuTabListButtonContainerStart");
          if (!MJ || !II || !JI) return;
          const iI = [JI, MJ],
            pI = () => {
              for (const JI of iI) JI.style.removeProperty("zoom");
              const II = MJ.scrollWidth - MJ.clientWidth;
              if (II > 1) {
                const pI = JI.offsetWidth + MJ.clientWidth;
                for (const JI of iI) JI.style.setProperty("zoom", String(pI / (pI + II)))
              }
            };
          pI();
          const rI = new ResizeObserver(pI);
          for (const EI of [II, ...II.children]) EI !== MJ && rI.observe(EI);
          const mI = new MutationObserver(pI);
          return mI.observe(MJ, {
            childList: !0,
            subtree: !0,
            characterData: !0,
            attributeFilter: ["class"]
          }), () => {
            rI.disconnect(), mI.disconnect();
            for (const II of iI) II.style.removeProperty("zoom")
          }
        }), [MJ]), (0, pI.useEffect)((() => {
          var II;
          null === gJ || void 0 === gJ || null === (II = gJ.querySelector(".EverythingMenuTabActive")) || void 0 === II || II.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [hI, gJ]);
        const uJ = {
            ..."inGame" === JI ? {} : (0, EI.fb)({
              focusOnClick: !1
            }),
            ...gI.i
          },
          xJ = II => {
            const JI = (0, wI.h)((JI => {
              (0, EI._)(JI.currentTarget), pJ.b.openPage(II)
            }), "pointerup");
            return {
              ...uJ,
              onPointerDown: II => {
                uJ.onPointerDown(II), JI.onPointerDown(II)
              },
              onPointerUp: II => {
                uJ.onPointerUp(II), JI.onPointerUp(II)
              },
              onClick: JI.onClick
            }
          },
          kJ = yE && (0, yI.jsx)("div", {
            ...xJ(DI.A),
            "data-pad-tab": !0,
            "data-pad-selected": hI === DI.A ? "true" : void 0,
            className: qI()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: hI === DI.A
            }),
            children: (0, yI.jsx)(pI.Suspense, {
              fallback: null,
              children: (0, yI.jsx)(yE.Label, {})
            })
          }),
          eJ = null !== hI;
        (0, pI.useEffect)((() => {
          hI === DI.r.CUSTOMISATION ? (0, YI.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, lI.d)()
          }) : null === hI && mI.d.get("everythingMenuOverLoadingScreen") && mI.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [hI]);
        const PJ = hI !== DI.r.COSMETIC_SHOP && !iI,
          DJ = hI === DI.r.SHOP;
        async function LJ() {
          await async function() {
            if (!SI) return;
            await SI(), TI(null)
          }(), pJ.b.close()
        }
        const XJ = (0, pI.useRef)(null),
          HJ = (0, pI.useCallback)((() => null !== XJ.current && (0, WI.f)(XJ.current)), []);

        function qJ() {
          pJ.b.back()
        }(0, pI.useEffect)((() => pJ.b.registerStepBack((() => !!HJ() || !!SI && (LJ(), !0)))), [HJ, SI]);
        const hJ = (0, pI.useMemo)((() => "inGame" === JI ? {
            text: II("settingsMenu:exitGame"),
            onClick: () => {
              (0, bI.b)()
            }
          } : (0, kI.isDiscordClient)() ? {
            text: II("settingsMenu:exitGame"),
            onClick: () => {
              (0, eI.s)()
            }
          } : null), [JI, II]),
          ZJ = eJ && !iI,
          KJ = "inGame" !== JI,
          yJ = ZJ && KJ,
          cJ = KJ || hI === DI.A;
        (0, pI.useLayoutEffect)((() => {
          if (yJ) return mI.d.set({
            menuCoversPage: !0
          }), () => {
            mI.d.set({
              menuCoversPage: !1
            })
          }
        }), [yJ]);
        const nJ = (0, pI.useRef)(null),
          CJ = ZJ && !(0, rJ.f)(hI) && "inGame" === JI;
        (0, zI.g)(nJ, CJ, ".EverythingMenuBackButton", "leave"), (0, zI.g)(nJ, CJ, ".EverythingMenuBody", "menu");
        const FJ = (0, yI.jsx)("div", {
          className: qI()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== dI
          }),
          onClick: qJ,
          children: (0, yI.jsx)(EI.l, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, yI.jsx)(MI.e, {
          showing: eJ,
          globallyUniqueKey: mJ.b,
          alwaysMountChildren: !0,
          keepsMovement: DJ,
          doGameplayStartStopOnShow: "inGame" === JI,
          children: (0, yI.jsx)(PI.d, {
            className: qI()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: HI
            }),
            show: ZJ,
            children: (0, yI.jsx)(uI.c, {
              close: qJ,
              togglePointerLock: !1,
              closeClassnameList: null !== dI ? CI.c : void 0,
              closeOnPressBackground: CI.f,
              children: (0, yI.jsxs)("div", {
                className: "EverythingMenu",
                ref: nJ,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": cJ ? "1" : "0.85"
                },
                children: [!(0, rJ.f)(hI) && (0, yI.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, yI.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [hJ && (0, yI.jsx)(EI.e, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: hJ.onClick,
                      children: hJ.text
                    }), (0, yI.jsx)(aI, {}), eJ && cI && (0, yI.jsx)("div", {
                      ...uJ,
                      className: "EverythingMenuWallet",
                      title: II("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, FI.j)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, yI.jsx)(NI.f, {})
                    })]
                  }), (0, yI.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: wJ,
                    "data-pad-tabs": "1",
                    children: [(0, yI.jsxs)("div", {
                      ...xJ(DI.r.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": hI === DI.r.SETTINGS ? "true" : void 0,
                      className: qI()("EverythingMenuTab EverythingMenuTabSettings", {
                        EverythingMenuTabActive: hI === DI.r.SETTINGS
                      }),
                      children: [II("general:settings"), tI("OpenSettings", "pause")]
                    }), (0, yI.jsxs)("div", {
                      ...xJ(DI.r.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": hI === DI.r.CUSTOMISATION ? "true" : void 0,
                      className: qI()("EverythingMenuTab", {
                        EverythingMenuTabActive: hI === DI.r.CUSTOMISATION
                      }),
                      children: [II("general:player"), tI("OpenCharacterCustomization")]
                    }), oI.featureFlags.useSocialFeatures && (0, yI.jsxs)("div", {
                      ...xJ(DI.r.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": hI === DI.r.SOCIAL ? "true" : void 0,
                      className: qI()("EverythingMenuTab", {
                        EverythingMenuTabActive: hI === DI.r.SOCIAL
                      }),
                      ...(0, YI.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, hI === DI.r.SOCIAL),
                      children: [II("socialBar:social"), (0, yI.jsx)(OI.b, {})]
                    }), KI && (0, yI.jsx)("div", {
                      ...xJ(DI.r.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": hI === DI.r.SEASON_PASS ? "true" : void 0,
                      className: qI()("EverythingMenuTab", {
                        EverythingMenuTabActive: hI === DI.r.SEASON_PASS
                      }),
                      children: (0, RI.I)(II, KI.seasonId)
                    }), kJ && yE && (0, yI.jsx)(pI.Suspense, {
                      fallback: kJ,
                      children: (0, yI.jsx)(yE.Shown, {
                        children: kJ
                      })
                    }), (0, vI.o)(VI) && (0, yI.jsxs)("div", {
                      ...xJ(DI.r.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": hI === DI.r.COSMETIC_SHOP ? "true" : void 0,
                      className: qI()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: hI === DI.r.COSMETIC_SHOP
                      }),
                      children: [(0, yI.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: II("store:title")
                      }), "new" === AI && (0, yI.jsx)(QI.b, {}), sI && (0, yI.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === JI && (0, yI.jsxs)("div", {
                      ...xJ(DI.r.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": hI === DI.r.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: qI()("EverythingMenuTab", {
                        EverythingMenuTabActive: hI === DI.r.LOBBY_LEADERBOARD
                      }),
                      children: [II("general:lobby"), tI("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, yI.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: FJ
                  })]
                }), (0, rJ.f)(hI) && null === dI && FJ, (0, rJ.f)(hI) && null !== dI && (0, rI.createPortal)(FJ, dI), (0, yI.jsxs)("div", {
                  ref: XJ,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, yI.jsx)(Kr, {
                    show: hI === DI.r.SETTINGS,
                    setBeforeResumeCallback: TI
                  }), (0, yI.jsx)(Fr, {
                    show: hI === DI.r.CUSTOMISATION
                  }), (0, yI.jsx)(UI.d.Provider, {
                    value: JJ,
                    children: (0, yI.jsx)(pI.Suspense, {
                      fallback: null,
                      children: (0, yI.jsx)(XI.c, {
                        show: hI === DI.r.SHOP,
                        LegacySidebar: nI
                      })
                    })
                  }), (0, yI.jsx)(Wr, {
                    show: hI === DI.r.LOBBY_LEADERBOARD
                  }), cI && (0, yI.jsx)(xm, {
                    show: hI === DI.r.COSMETIC_SHOP
                  }), !cI && (0, yI.jsx)(em, {
                    show: hI === DI.r.COSMETIC_SHOP
                  }), (0, yI.jsx)(fm, {
                    show: hI === DI.r.SOCIAL
                  }), (0, yI.jsx)(XE, {
                    show: hI === DI.r.SEASON_PASS
                  }), yE && hI === DI.A && (0, yI.jsx)(pI.Suspense, {
                    fallback: null,
                    children: (0, yI.jsx)(yE.Body, {})
                  })]
                }), (0, yI.jsx)(pI.Suspense, {
                  fallback: null,
                  children: (0, yI.jsx)(IJ.d, {})
                }), !(0, oI.isMobileApp)() && (0, BI.p)() && (0, LI.f)(ZI.getPlayerRanks()) && (0, yI.jsx)(PI.d, {
                  ref: EJ,
                  className: qI()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: DJ
                  }),
                  show: PJ,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, yI.jsx)(jI.b, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: EJ
                    },
                    showing: eJ && PJ,
                    verticalAlign: "center",
                    horizontalAlign: DJ ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  12978: (II, JI, iI) => {
    iI.d(JI, {
      c: () => KI,
      g: () => hI,
      h: () => ZI
    });
    var pI = iI(2679),
      rI = iI(2734),
      mI = iI(4429),
      EI = iI(4370),
      gI = iI(4437),
      wI = iI(4511),
      MI = iI(4366),
      uI = iI(4394),
      xI = iI(4376),
      kI = iI(4433);
    const eI = {
        ...MI.s,
        hudId: "tasks"
      },
      PI = {
        ...MI.f,
        hudId: "cosmetics"
      },
      DI = {
        ...MI.n,
        hudId: "scoreboard"
      },
      LI = {
        ...MI.h,
        hudId: "emotes"
      },
      XI = {
        ...MI.j,
        hudId: "invite"
      },
      HI = {
        ...MI.G,
        hudId: "invite"
      },
      qI = {
        id: "CodeEditor",
        icon: "code",
        noaAction: null,
        open: () => {
          (0, EI.i)(pI.gameBridge.lookup("localPos", null), "touch_button")
        }
      };

    function hI() {
      return function(II, JI) {
        const iI = [...II, ...JI];
        return (0, wI.L)(gI.I).flatMap((II => iI.filter((JI => JI.hudId === II))))
      }(function() {
        const II = !!(0, xI.m)("canCustomiseChar"),
          JI = [];
        return (0, MI.y)() && JI.push(eI), II && JI.push(PI), JI.push(DI, LI), JI
      }(), function() {
        const II = (0, rI.l)("connectedGame", kI.e);
        return (0, mI.d)() ? [XI] : II ? [HI] : []
      }())
    }

    function ZI() {
      const II = hI();
      return gI.I.filter((JI => !wI.q.has(JI) || II.some((II => II.hudId === JI))))
    }

    function KI() {
      return {
        rightOfCamera: (0, uI.b)() ? MI.r : null,
        leftEnd: null === (0, MI.u)() ? null : qI
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);