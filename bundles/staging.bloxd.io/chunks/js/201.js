export const id = 201;
export const ids = [201];
export const modules = {
  37679: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      EverythingMenu: () => cn
    });
    var kO = EO(58),
      LO = EO(74),
      zO = EO(1284),
      nO = EO(1115),
      dO = EO(4082),
      BO = EO(92),
      HO = EO(1358),
      QO = EO(2436),
      hO = EO(6435),
      VO = EO(1705),
      tO = EO(21),
      gO = EO(1235),
      wO = EO(1245),
      bO = EO(1759),
      DO = EO(399),
      UO = EO(692),
      RO = EO(741),
      KO = EO(37686),
      cO = EO(2382),
      FO = EO(4785),
      fO = EO(1693),
      GO = EO(37684),
      ZO = EO(803),
      vO = EO(1787);
    const JO = /party\s*voice/i;
    let pO = !1;

    function mO(OO) {
      return Object.keys(OO).some((OO => OO.startsWith("__reactFiber$")))
    }
    const jO = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function sO(OO) {
      var yO;
      return (null !== (yO = OO.textContent) && void 0 !== yO ? yO : "").replace(/\s+/g, " ").trim()
    }

    function oO(OO) {
      for (const yO of function(OO) {
          const yO = new Set;
          for (const EO of OO.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) yO.add(EO);
          for (const EO of [OO, ...OO.querySelectorAll(jO)])
            for (const OO of EO.children) yO.add(OO);
          return [...yO]
        }(OO))
        if (!mO(yO) || !yO.matches(jO) && JO.test(sO(yO))) return yO;
      return null
    }

    function iO(OO) {
      return OO.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const lO = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function TO(OO) {
      const yO = document.createTreeWalker(OO, NodeFilter.SHOW_TEXT, {
        acceptNode: OO => {
          var yO, EO;
          return lO.has(null !== (yO = null === (EO = OO.parentElement) || void 0 === EO ? void 0 : EO.tagName.toUpperCase()) && void 0 !== yO ? yO : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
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

    function uO(OO, yO) {
      const EO = iO(yO).slice(0, 40) || "blank";
      return `${(iO(OO.toLowerCase())||"none").slice(0,Math.max(23,ZO.lb-1-EO.length))}:${EO}`.slice(0, ZO.lb)
    }
    var qO = EO(37688),
      xO = EO(37712),
      NO = EO(37715),
      IO = EO(1768),
      YO = EO(1674),
      XO = EO(1772),
      aO = EO(2086),
      CO = EO(9224),
      PO = EO(37744),
      rO = EO(4252),
      WO = EO(1265);

    function AO(OO) {
      let {
        setApplySettingsCallback: yO
      } = OO;
      const {
        clientEscMenuOptions: EO
      } = (0, tO.r)(["clientEscMenuOptions"]), [LO, zO] = (0, kO.useState)(!1), [nO, dO] = (0, kO.useState)(!1), [BO, HO] = (0, kO.useState)(6400), [QO, hO] = (0, kO.useState)(3600), [VO, gO] = (0, kO.useState)(!1), [wO, bO] = (0, kO.useState)(!1);

      function DO(OO) {
        const yO = "screenshot" === OO ? dO : zO;
        yO(!0);
        const EO = VO ? "normals" : wO ? "depth" : null;
        PO.devTools.downloadScene(OO, {
          width: BO,
          height: QO,
          colouring: EO
        }).catch((OO => {
          console.error("Couldn't download the scene", OO)
        })).finally((() => {
          yO(!1)
        }))
      }
      return (0, WO.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, WO.jsxs)("div", {
          className: "SettingBox",
          children: [(0, WO.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, WO.jsx)(IO.d, {
            onClick: rO.e,
            children: "Open Console"
          })]
        }), (0, WO.jsx)(CO.d, {
          label: "Disable Ambient Occlusion",
          checked: EO.disableAmbientOcclusion,
          onClick: OO => {
            tO.e.setClientEscMenuOptions({
              disableAmbientOcclusion: OO
            }), yO(CO.l)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), PO.devTools.supports("ambientLight") && (0, WO.jsx)(CO.i, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: EO.ambientLightIntensity,
          onChange: OO => {
            PO.devTools.setAmbientLightIntensity(OO).then((() => {
              tO.e.setClientEscMenuOptions({
                ambientLightIntensity: OO
              })
            })).catch((OO => {
              console.error("Couldn't set the ambient light", OO)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), PO.devTools.supports("weaponRaycasts") && (0, WO.jsx)(CO.d, {
          label: "Show Weapon Raycasts",
          checked: EO.showWeaponRaycasts,
          onClick: OO => {
            tO.e.setClientEscMenuOptions({
              showWeaponRaycasts: OO
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, WO.jsx)(CO.d, {
          label: "Hide Nametags",
          checked: EO.hideNametags,
          onClick: OO => {
            tO.e.setClientEscMenuOptions({
              hideNametags: OO
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), PO.devTools.supports("sceneDownload") && (0, WO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, WO.jsx)(CO.d, {
            label: "Apply normal-based coloring",
            checked: VO,
            onClick: OO => {
              gO(OO), OO && bO(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, WO.jsx)(CO.d, {
            label: "Apply depth-based coloring",
            checked: wO,
            onClick: OO => {
              bO(OO), OO && gO(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, WO.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, WO.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, WO.jsx)(aO.d, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (OO, yO) => {
                const EO = parseInt(OO) || 6400;
                HO(EO)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: BO.toString()
            }), (0, WO.jsx)("span", {
              children: "X"
            }), (0, WO.jsx)(aO.d, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (OO, yO) => {
                const EO = parseInt(OO) || 3600;
                hO(EO)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: QO.toString()
            }), (0, WO.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, WO.jsxs)(IO.d, {
                onClick: () => {
                  DO("screenshot")
                },
                disabled: nO,
                children: [nO && (0, WO.jsx)(XO.d, {}), "Download Screenshot"]
              }), (0, WO.jsxs)(IO.d, {
                onClick: () => {
                  DO("glb")
                },
                disabled: LO,
                children: [LO && (0, WO.jsx)(XO.d, {}), "Download GLB"]
              })]
            })]
          }), (0, WO.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    EO(37759);
    var eO = EO(3806),
      SO = EO(5315),
      MO = EO(1286),
      Oy = EO(6734),
      yy = EO(37762),
      Ey = EO(4585),
      ky = EO(4597),
      Ly = EO(1829),
      zy = EO(1418),
      ny = EO(704),
      dy = EO(2601),
      By = EO(2728),
      Hy = EO(1812),
      Qy = EO(404),
      hy = EO(672),
      Vy = EO(3990),
      ty = EO(2554),
      gy = EO(6268),
      wy = EO(37764),
      by = EO(37771),
      Dy = EO(6160),
      Uy = EO(4592),
      Ry = EO(37777),
      Ky = EO(2992),
      cy = EO(4407),
      Fy = EO(2531),
      fy = EO(37795),
      Gy = EO(37802),
      Zy = EO(1230),
      vy = EO.n(Zy),
      Jy = EO(1431),
      py = EO(1387),
      my = EO(37804),
      jy = EO(5248),
      sy = EO(4376),
      oy = EO(4031);

    function iy() {
      const {
        t: OO
      } = (0, HO.B)(), {
        data: yO,
        failed: EO
      } = (0, sy.g)(jy.e, !0);
      return 0 === (null === yO || void 0 === yO ? void 0 : yO.length) || null === yO && !EO ? null : (0, WO.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, WO.jsx)("div", {
          className: "AccountSettingsLabel",
          children: OO("paymentHistory:title")
        }), null === yO && EO && (0, WO.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: OO("paymentHistory:loadFailed")
        }), null !== yO && (0, WO.jsx)("ul", {
          className: "PaymentHistoryList",
          children: yO.map((yO => (0, WO.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, WO.jsx)(oy.d, {
              entry: yO
            }), (0, WO.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, WO.jsx)("div", {
                children: (0, oy.i)(OO, yO)
              }), (0, WO.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(yO.at).toLocaleDateString(), "number" === typeof yO.orderId && ` \xb7 ${OO("paymentHistory:order",{orderId:yO.orderId})}`]
              })]
            })]
          }, (0, jy.b)(yO))))
        })]
      })
    }
    var ly = EO(4927),
      Ty = EO(1391),
      uy = EO(1631),
      qy = EO(1056),
      xy = EO(1363),
      Ny = EO(1603),
      Iy = EO(2762),
      Yy = EO(37780),
      Xy = EO(37808),
      ay = EO(6760);

    function Cy() {
      const {
        userContext: OO,
        isUserContextUpdating: yO
      } = (0, zO.d)(), {
        t: EO
      } = (0, HO.B)(), [LO, nO] = (0, kO.useState)(!1), [dO, QO] = (0, kO.useState)(null), [hO, VO] = (0, kO.useState)(null), gO = (0, Iy.e)(), wO = yO || LO, bO = LO || yO && (null === hO || void 0 === hO ? void 0 : hO.account) === OO.whamm;
      return (0, WO.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, WO.jsxs)(IO.N, {
          onClick: async function() {
            if (!LO) {
              nO(!0);
              try {
                const yO = await async function() {
                  const [yO, kO] = await Promise.all([(0, Yy.d)(), ry(OO)]);
                  if (!gO.current) return Ty.e.ok();
                  const LO = (0, zy.c)(OO.getPlayerName(), !BO.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await uy.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: LO
                        }
                      },
                      subtitle: (0, WO.jsx)(Xy.h, {
                        warning: Py(OO.hasLogin(), kO),
                        subscriptions: yO
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: kO ? EO("auth:deleteAccountTypedConfirm", {
                        playerName: LO
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return Ty.e.ok();
                  const zO = await (0, MO.postJsonWithMetricsCookiesAndJsonResponse)(`${xy.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: tO.e.get("gameState")
                  }, {
                    retries: 3
                  }, OO.getMetricsCookies());
                  if (zO.error) return Ty.e.error(zO.error);
                  const {
                    deletion: nO
                  } = zO;
                  return await uy.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, WO.jsx)(Xy.d, {
                      deletion: nO
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, RO.isDiscordClient)() && (0, Ny.p)("User deleted their account"), ay.c.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), VO({
                    account: OO.whamm
                  }), (0, Oy.g)(OO.whamm, {
                    keepStoredGuest: !0
                  }), Ty.e.ok()
                }(), kO = yO.isError() ? yO.asError().message : null;
                QO(kO)
              } catch (yO) {
                console.error("Failed to delete account:", yO), QO(EO("auth:genericDeleteAccountError"))
              }
              nO(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: wO,
          children: [bO && (0, WO.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, WO.jsx)(XO.d, {})
          }), EO("auth:deleteAccount")]
        }), dO && (0, WO.jsx)("div", {
          className: "DeleteAccountError",
          children: dO
        })]
      })
    }

    function Py(OO, yO) {
      return (0, RO.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : OO ? "auth:deleteAccountLossWarning" : yO ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function ry(OO) {
      try {
        const {
          accountCreatedAt: yO
        } = await (0, qy.l)(Hy.d.getPlayerProfile(OO, {
          lowerCaseName: OO.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== yO && Date.now() - yO >= 7 * Qy.f
      } catch (yO) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", yO), !0
      }
    }
    EO(37816);
    var Wy = EO(5024),
      Ay = EO(6135),
      ey = EO(6130);

    function Sy() {
      const {
        t: OO
      } = (0, HO.B)(), {
        data: yO,
        failed: EO
      } = (0, sy.g)(Wy.c, !0), kO = null === yO ? null : (0, Wy.e)(yO);
      return (0, WO.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, WO.jsx)("div", {
          className: "AccountSettingsLabel",
          children: OO("settingsMenu:blockedAndIgnoredPlayers")
        }), null === kO && !EO && (0, WO.jsx)(XO.d, {}), null === kO && EO && (0, WO.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [OO("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, WO.jsx)(IO.d, {
            className: "SmallTextLight",
            onClick: () => {
              Wy.c.refresh()
            },
            children: OO("general:tryAgain")
          })]
        }), 0 === (null === kO || void 0 === kO ? void 0 : kO.length) && (0, WO.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: OO("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== kO && kO.length > 0 && (0, WO.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: kO.map((yO => {
            let {
              name: EO,
              exclusion: kO
            } = yO;
            const LO = ey.g[kO];
            return (0, WO.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, WO.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: EO
              }), (0, WO.jsx)(IO.g, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, Ay.e)(LO, EO, {
                    chatMessage: null
                  })
                },
                children: OO(ey.k[LO].text)
              })]
            }, EO)
          }))
        })]
      })
    }
    const My = (0, kO.memo)((function(OO) {
      var yO, EO;
      let {
        inGame: LO
      } = OO;
      const {
        t: nO,
        selectedLanguage: dO
      } = (0, HO.B)(), {
        hideSocialLocationFrom: QO
      } = (0, tO.r)(["hideSocialLocationFrom"]), hO = (0, Fy.usePurchasesAllowed)(), VO = (0, ly.i)();
      (0, Uy.f)();
      const wO = (0, eO.d)(),
        {
          userContext: bO,
          isUserContextUpdating: DO
        } = (0, zO.d)(),
        [UO, KO] = (0, kO.useState)(null !== (yO = bO.getPlayerName()) && void 0 !== yO ? yO : ""),
        [cO, FO] = (0, kO.useState)(null),
        fO = (0, Qy.Wb)((0, HO.q)(dO.code, "general:timeLeft"), bO.superRankInfo),
        GO = null === (EO = (0, fy.b)(!0)) || void 0 === EO ? void 0 : EO.text,
        ZO = Date.now(),
        JO = (0, ty.g)(ZO),
        pO = (0, Vy.t)(ZO),
        mO = (0, ty.e)(ZO),
        jO = (0, Vy.o)(JO.id),
        {
          purchasing: sO,
          error: oO,
          purchase: iO
        } = (0, Ey.d)(ky.c),
        lO = mO && (0, WO.jsxs)(IO.j, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, cy.e)({
              productId: pO.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, WO.jsx)(Vy.h, {}), nO(jO.giftKey)]
        }),
        TO = (0, Vy.l)(bO.getPlayerRanks(), ZO),
        uO = (0, Vy.q)(bO.superRankInfo, ZO),
        qO = (0, by.c)(),
        xO = (0, Dy.b)(null !== uO && void 0 !== uO ? uO : ZO, "superRankEnds:settingsLine"),
        NO = JO.id !== hy.u.id || (0, Qy.nc)(bO.superRankInfo),
        PO = NO && !TO && (0, Qy.nc)(bO.superRankInfo) ? bO.superRankInfo : null,
        rO = fO ? nO("general:timeLeft", {
          time: fO
        }) : !(NO && hO) && GO,
        [AO, Zy] = (0, kO.useState)(!1),
        [jy, sy] = (0, kO.useState)(!1),
        oy = (0, kO.useRef)(null),
        Ty = (0, kO.useRef)(null);
      (0, SO.d)(Ty, LO);
      const uy = (0, dy.d)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        qy = bO !== MO.NULL_USER_CONTEXT && !bO.isLoggedIn(),
        xy = qy && 0 !== (null === uy || void 0 === uy ? void 0 : uy.length),
        Ny = qy && !bO.hasLogin(),
        [Iy, Yy] = (0, kO.useState)([]),
        [Xy, ay] = (0, kO.useState)(!1),
        Py = bO.playerHasRank("youtuber"),
        ry = (0, kO.useCallback)((() => Hy.d.getPlayerProfile(bO, {
          lowerCaseName: bO.getPlayerName().toLowerCase()
        }).then((OO => {
          Yy(OO.socialLinks)
        })).catch((OO => {
          console.error("Failed to refresh social links", OO)
        }))), [bO]);

      function Wy(OO) {
        OO !== UO && ((0, zy.m)(OO) ? (OO = (0, zy.q)(OO), FO(nO("homePage:nameCharacters"))) : FO(null), oy.current && (oy.current.value = OO), KO(OO))
      }
      return (0, kO.useEffect)((() => {
        const OO = setInterval(wO, 1e3);
        return () => {
          clearInterval(OO)
        }
      }), [wO]), (0, kO.useEffect)((() => {
        var OO;
        KO(null !== (OO = bO.getPlayerName()) && void 0 !== OO ? OO : "")
      }), [bO]), (0, kO.useEffect)((() => {
        if (!Py || DO) return;
        let OO = !1;
        return ay(!0), Yy([]), Hy.d.getPlayerProfile(bO, {
          lowerCaseName: bO.getPlayerName().toLowerCase()
        }).then((yO => {
          OO || Yy(yO.socialLinks)
        })).catch((OO => {
          console.error("Failed to load social links", OO)
        })).finally((() => {
          OO || ay(!1)
        })), () => {
          OO = !0
        }
      }), [Py, DO, bO]), (0, WO.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [LO && (0, WO.jsx)(Jy.b, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: nO("settingsMenu:accountSettingsInGameWarning")
        }), (0, WO.jsxs)("div", {
          ref: Ty,
          className: vy()("AccountSettingsLockable", {
            AccountSettingsLocked: LO
          }),
          "data-pad-ignore": LO || void 0,
          children: [(0, WO.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, WO.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [nO("homePage:discordNamePopupTitle"), (0, WO.jsxs)(Ly.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, ny.i)({
                  name: bO.getPlayerName()
                }),
                onClick: () => {
                  gO.c.close()
                },
                children: [(0, WO.jsx)(YO.c, {
                  name: "arrow-up-right-from-square"
                }), " ", nO("profileCard:viewProfile")]
              })]
            }), (0, WO.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, WO.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [BO.featureFlags.canChangeName && (0, WO.jsx)(aO.d, {
                  className: "EnterName",
                  placeholderText: nO("homePage:enterName"),
                  maxLength: zy.i,
                  defaultValue: UO,
                  onValueChange: OO => {
                    Wy(OO)
                  },
                  forcedText: AO || !BO.featureFlags.canChangeName ? UO : null,
                  blurOnEnter: !0,
                  domRef: oy
                }), (0, WO.jsx)(IO.d, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    Wy((0, zy.g)())
                  },
                  children: (0, WO.jsx)(YO.c, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !BO.featureFlags.canChangeName && (0, WO.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, zy.c)(UO, !BO.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, WO.jsx)(IO.d, {
                className: "ChooseNameButton",
                disabled: AO || UO === bO.getPlayerName(),
                onClick: () => {
                  UO.length < zy.j ? FO(nO("homePage:changeNameMinLengthError", {
                    length: zy.j
                  })) : UO.length > zy.i ? FO(nO("homePage:changeNameMaxLengthError", {
                    length: zy.i
                  })) : (Zy(!0), FO(null), (0, yy.j)(bO, UO).then((OO => {
                    Zy(!1), "taken" === OO.outcome ? FO(nO("homePage:nameTaken")) : "refused" === OO.outcome ? FO(OO.message) : "failed" === OO.outcome && FO(nO((0, yy.f)(OO.failure)))
                  })))
                },
                children: nO("general:choose")
              })]
            }), cO && (0, WO.jsx)("div", {
              className: "ChooseAccNameError",
              children: cO
            })]
          }), (0, WO.jsx)(CO.d, {
            label: (() => {
              if ((0, py.n)(QO)) {
                const OO = (0, HO.q)(dO.code, "general:timeLeft"),
                  yO = (0, Qy.W)(OO, Date.now(), QO + py.j);
                return `${nO("settingsMenu:hideSocialLocation")} (${nO("general:timeLeft",{time:yO})})`
              }
              return nO("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const OO = !(0, py.n)(QO);
              (0, vO.reportAnalyticsClick)({
                id: "social.hide_location",
                value: OO ? "on" : "off"
              }), sy(!0), Hy.d.setHideSocialLocation(bO, OO).then((() => {
                tO.e.set({
                  hideSocialLocationFrom: OO ? Date.now() : null
                })
              })).finally((() => {
                sy(!1)
              }))
            },
            checked: (0, py.n)(QO),
            disabled: jy
          }), Py && (0, WO.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, WO.jsx)("div", {
              className: "AccountSettingsLabel",
              children: nO("settingsMenu:socialLinks")
            }), Xy && (0, WO.jsx)(XO.d, {}), !Xy && (0, WO.jsx)(my.d, {
              socialLinks: Iy,
              editable: !0,
              userContext: bO,
              onLinksUpdated: ry
            })]
          }), (0, WO.jsxs)("div", {
            className: "SettingBox",
            children: [(0, WO.jsx)("div", {
              className: "AccountSettingsLabel",
              children: nO(xy ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, WO.jsx)(By.e, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), BO.featureFlags.useLogin && (null !== bO.loggedInInfo || bO.isLoggedIn()) && (0, WO.jsxs)(WO.Fragment, {
              children: [(0, WO.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, WO.jsxs)(IO.N, {
                onClick: () => {
                  (0, Oy.g)(bO.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: bO.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, WO.jsx)(YO.c, {
                  name: "right-from-bracket"
                }), nO("auth:signOut")]
              })]
            })]
          }), null !== PO && (0, WO.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, WO.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, WO.jsx)(Vy.e, {
                tierId: PO.tier
              })
            }), (0, WO.jsx)(Ry.c, {})]
          }), !TO && hO && (0, WO.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, WO.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, WO.jsx)(Vy.e, {
                tierId: JO.id
              })
            }), null !== uO && (0, WO.jsx)(gy.e, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: uO,
              timeLeft: qO ? xO : void 0
            }), (0, WO.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, WO.jsxs)(IO.j, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, Ky.r)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, WO.jsx)(Vy.h, {}), nO(null !== uO ? "store:upgradeToHyperRank" : jO.getKey)]
              }), null !== uO && (0, WO.jsx)(wy.b, {
                className: "AccountSettingsHyperRankProlong"
              }), lO]
            }), (0, WO.jsx)(ly.b, {
              ...VO
            })]
          }), TO && (0, WO.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, WO.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, WO.jsx)(Vy.e, {
                tierId: JO.id
              }), rO && (0, WO.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", rO, ")"]
              })]
            }), NO && (0, WO.jsx)(Ry.c, {}), hO && mO && (0, WO.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, Qy.nc)(bO.superRankInfo) && (0, WO.jsx)(Gy.c, {
                subscribable: JO.id === hy.g.id,
                days: pO.product.days,
                price: pO.price,
                buying: sO,
                onBuyDays: () => {
                  iO(pO.id, "accountSettings")
                }
              }), lO]
            }), oO && (0, WO.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: nO(oO)
            }), (0, WO.jsx)(ly.b, {
              ...VO
            })]
          }), (0, WO.jsx)(iy, {}), BO.featureFlags.useSocialFeatures && (0, WO.jsx)(Sy, {}), (0, WO.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, WO.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, WO.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: nO(OE(Ny, xy))
              }), (0, RO.isDiscordClient)() && (0, WO.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: nO("auth:discordActivityKickWarning")
              }), (0, WO.jsx)(Cy, {})]
            }), (0, WO.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: nO(Ny ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function OE(OO, yO) {
      return OO ? yO ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    EO(37820);
    var yE = EO(37829),
      EE = EO(5107),
      kE = EO(1400),
      LE = EO(1745),
      zE = EO(37839),
      nE = EO(37858);
    const dE = [.8, .9, 1, 1.1, 1.25],
      BE = (0, kO.memo)((function(OO) {
        let {
          inGame: yO
        } = OO;
        const {
          t: EO,
          selectedLanguage: kO
        } = (0, HO.B)(), {
          clientEscMenuOptions: LO,
          showDebugOverlay: zO,
          isTouchScreen: nO
        } = (0, tO.r)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), QO = (0, dO.k)("hideCoordinates");
        let hO = "settingsMenu:showCoordinates",
          VO = "settingsMenu:showChunkCoordinates";

        function gO(OO) {
          const yO = new Intl.DisplayNames([OO], {
            type: "language"
          }).of(OO);
          return yO.charAt(0).toUpperCase() + yO.slice(1)
        }
        return QO && (hO = "settingsMenu:showCoordinatesHidden", VO = "settingsMenu:showChunkCoordinatesHidden"), (0, WO.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [yO && BO.featureFlags.canUseInviteLinks && (0, WO.jsxs)("div", {
            className: "SettingBox",
            children: [(0, WO.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: EO("settingsMenu:inviteLink")
            }), (0, WO.jsx)(yE.c, {})]
          }), (0, WO.jsxs)("div", {
            className: "SettingBox",
            children: [(0, WO.jsx)("div", {
              className: "SliderText SettingsMenuLanguageLabel",
              children: EO("settingsMenu:language")
            }), (0, WO.jsx)(EE.c, {
              options: Object.entries(HO.n).map((OO => {
                let [yO, EO] = OO;
                return {
                  label: (0, WO.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, WO.jsx)("img", {
                      src: EO.flagImg,
                      alt: "flag"
                    }), (0, WO.jsxs)("span", {
                      children: [gO(yO), " ", (0, WO.jsxs)("span", {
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
                kE.d.get().setCurrentLanguage(OO.value)
              }
            })]
          }), (0, WO.jsx)(CO.e, {
            label: EO("settingsMenu:uiSize"),
            options: dE.map((OO => ({
              value: String(OO),
              label: `${Math.round(100*OO)}%`
            }))),
            value: String(LO.uiSize),
            onChange: OO => {
              tO.e.setClientEscMenuOptions({
                uiSize: Number(OO)
              })
            },
            circleInfoText: EO("settingsMenu:uiSizeInfo")
          }), yO && nO && (0, nE.c)() && (0, WO.jsx)(zE.e, {}), !(0, BO.isMobileApp)() && (0, LE.f)() && BO.featureFlags.useForceRotateForceFullscreenOverlay && (0, WO.jsx)(CO.d, {
            label: EO("settingsMenu:disableFullscreenMode"),
            checked: LO.disableFullscreen,
            onClick: OO => {
              tO.e.setClientEscMenuOptions({
                disableFullscreen: OO
              })
            }
          }), (0, WO.jsxs)("div", {
            className: "SettingBoxGroup",
            children: [(0, WO.jsx)(CO.d, {
              label: EO(hO),
              checked: LO.showCoordinates,
              onClick: OO => {
                tO.e.setClientEscMenuOptions({
                  showCoordinates: OO
                })
              },
              disabled: QO
            }), (0, WO.jsx)(CO.d, {
              label: EO(VO),
              checked: LO.showChunkCoordinates,
              onClick: OO => {
                tO.e.setClientEscMenuOptions({
                  showChunkCoordinates: OO
                })
              },
              disabled: QO
            }), (0, WO.jsx)(CO.d, {
              label: EO("settingsMenu:showFps"),
              checked: LO.showFPS,
              onClick: OO => {
                tO.e.setClientEscMenuOptions({
                  showFPS: OO
                })
              }
            }), (0, Ny.v)() && (0, WO.jsx)(CO.d, {
              label: EO("settingsMenu:showChat"),
              checked: LO.showChat,
              onClick: OO => {
                tO.e.setClientEscMenuOptions({
                  showChat: OO
                })
              }
            }), (0, WO.jsx)(CO.d, {
              label: EO("settingsMenu:showDebugOverlay"),
              checked: zO,
              onClick: OO => {
                tO.e.set({
                  showDebugOverlay: OO
                })
              }
            }), (0, WO.jsx)(CO.d, {
              label: EO("settingsMenu:showNewItemIndicator"),
              checked: LO.showNewItemIndicator,
              onClick: OO => {
                tO.e.setClientEscMenuOptions({
                  showNewItemIndicator: OO
                })
              }
            }), (0, WO.jsx)(CO.d, {
              label: EO("settingsMenu:showTeamSymbols"),
              checked: LO.showTeamSymbols,
              onClick: OO => {
                tO.e.setClientEscMenuOptions({
                  showTeamSymbols: OO
                })
              },
              circleInfoText: EO("settingsMenu:showTeamSymbolsInfo")
            })]
          })]
        })
      }));

    function HE(OO) {
      return `${Math.round(100*OO)}%`
    }
    const QE = (0, kO.memo)((function() {
      const {
        t: OO
      } = (0, HO.B)(), {
        soundVolume: yO,
        musicVolume: EO,
        clientEscMenuOptions: kO
      } = (0, tO.r)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, WO.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, WO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, WO.jsx)(CO.i, {
            name: OO("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: EO,
            onChange: OO => {
              tO.e.set({
                musicVolume: Math.round(100 * OO) / 100
              })
            },
            format: HE
          }), (0, WO.jsx)(CO.i, {
            name: OO("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: yO,
            onChange: OO => {
              tO.e.set({
                soundVolume: Math.round(100 * OO) / 100
              })
            },
            format: HE
          })]
        }), (0, WO.jsx)(CO.d, {
          label: OO("settingsMenu:showSoundDirections"),
          checked: kO.showSoundDirections,
          onClick: OO => {
            tO.e.setClientEscMenuOptions({
              showSoundDirections: OO
            })
          },
          circleInfoText: OO("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var hE = EO(1022),
      VE = EO(37865),
      tE = EO(4280),
      gE = EO(37868),
      wE = EO(2944);
    const bE = {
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
      DE = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function UE(OO) {
      let {
        setting: yO,
        value: EO
      } = OO;
      const {
        t: LO
      } = (0, HO.B)(), zO = (0, Iy.e)(), [nO, dO] = (0, kO.useState)(null), [BO, QO] = (0, kO.useState)(!1), [hO, VO] = (0, kO.useState)(null);
      return (0, kO.useEffect)((() => {
        "remindersOn" === yO && (0, wE.f)().then((OO => {
          zO.current && VO((() => OO))
        }), (OO => {
          console.error("Couldn't tell whether this device can take push notifications:", OO)
        }))
      }), [yO, zO]), (0, WO.jsx)(CO.d, {
        className: vy()({
          DailyDropSettingFailed: BO
        }),
        label: LO(DE[yO].label),
        checked: null !== nO && void 0 !== nO ? nO : EO,
        note: BO ? LO("dailyDrop:settingFailed") : void 0,
        onClick: OO => {
          null === nO && (dO(OO), QO(!1), OO && null !== hO && hO().catch((OO => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", OO)
          })), (0, tE.o)("daily_drop.setting", `${DE[yO].reportAs}_${OO?"on":"off"}`), "remindersOn" === yO && (0, gE.k)(), (0, tE.s)("hidden" === yO ? {
            hidden: OO
          } : {
            remindersOn: OO
          }).catch((OO => {
            console.error(`Failed to save the Lucky Skin Block's ${yO} setting:`, OO), zO.current && QO(!0)
          })).finally((() => {
            zO.current && dO(null)
          })))
        }
      })
    }
    const RE = (0, kO.memo)((function() {
      const {
        t: OO
      } = (0, HO.B)(), {
        clientEscMenuOptions: yO
      } = (0, tO.r)(["clientEscMenuOptions"]), {
        userContext: EO
      } = (0, zO.d)(), kO = EO.dailyDrop;
      return (0, WO.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [BO.featureFlags.useSocialFeatures && (0, WO.jsx)(CO.e, {
          label: OO("notificationSettings:friendRequests"),
          options: hE.b.map((yO => ({
            value: yO,
            label: OO(bE[yO].label)
          }))),
          value: yO.friendRequestNotifications,
          onChange: OO => {
            tO.e.setClientEscMenuOptions({
              friendRequestNotifications: OO
            })
          },
          circleInfoText: (0, WO.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: hE.b.map((yO => (0, WO.jsxs)("div", {
              children: [(0, WO.jsx)("b", {
                children: OO(bE[yO].label)
              }), ": ", OO(bE[yO].info)]
            }, yO)))
          })
        }), BO.featureFlags.useSocialFeatures && (0, WO.jsx)(CO.d, {
          label: OO("settingsMenu:showFriendOnlineToasts"),
          checked: yO.showFriendOnlineToasts,
          onClick: OO => {
            tO.e.setClientEscMenuOptions({
              showFriendOnlineToasts: OO
            })
          }
        }), null !== kO && (0, WO.jsxs)(WO.Fragment, {
          children: [(0, WO.jsx)(UE, {
            setting: "remindersOn",
            value: kO.remindersOn
          }), (0, WO.jsx)(UE, {
            setting: "hidden",
            value: kO.hidden
          })]
        }), (0, WO.jsx)(VE.e, {})]
      })
    }));
    var KE = EO(809),
      cE = EO(922),
      FE = EO(984),
      fE = EO(5411),
      GE = EO(5402),
      ZE = EO(24),
      vE = EO(37875),
      JE = EO(37881),
      pE = EO(37897),
      mE = EO(6444),
      jE = EO(37916),
      sE = EO(37924),
      oE = EO(37932),
      iE = EO(32);

    function lE(OO) {
      var yO, LO, zO;
      let {
        minChunkAddDist: nO,
        getValue: QO,
        onChange: hO,
        setApplySettingsCallback: VO
      } = OO;
      const {
        t: gO
      } = (0, HO.B)(), {
        clientEscMenuOptions: wO
      } = (0, tO.r)(["clientEscMenuOptions", "showDistantNametags"]), [, RO] = (0, kO.useReducer)((OO => OO + 1), 0);
      (0, bO.g)("updatedChunkLoadDist", RO);
      const cO = (0, kO.useRef)(wO.antiAliasing),
        FO = (0, kO.useRef)(wO.useWebGpu),
        [fO, ZO] = (0, kO.useState)(null),
        [vO, JO] = (0, kO.useState)(!1),
        [pO, mO] = (0, kO.useState)((() => (0, GE.f)(BO.featureFlags.settings.canUseShaderPacks))),
        [jO] = (0, kO.useState)((() => tO.e.isWebGpuDefaultOff())),
        [sO] = (0, kO.useState)(cE.i),
        [oO] = (0, kO.useState)(FE.h),
        [iO] = (0, kO.useState)((() => !0 === iE.i.getItem(DO.Wb)));
      (0, kO.useEffect)((() => {
        let OO = !1;
        return (0, BO.hasUsableWebGpuAdapter)().then((async yO => {
          const EO = !yO && await (0, oE.c)();
          OO || (ZO(yO || EO), JO(EO))
        })), (0, GE.m)(BO.featureFlags.settings.canUseShaderPacks) && (0, fE.h)().then((async yO => {
          const kO = null !== yO && await async function(OO) {
            const [{
              isShaderPackActive: yO
            }, {
              loadPageShaderPackCompiler: kO
            }] = await Promise.all([EO.e(183).then((() => EO(9204))), Promise.all([EO.e(104), EO.e(176)]).then((() => EO(9164)))]);
            return yO(OO, await kO())
          }(yO);
          OO || mO(kO)
        })), () => {
          OO = !0
        }
      }), []);
      const lO = (!(pO && !iO) || !vO) && fO,
        TO = (0, JE.c)(wO.useWebGpu, lO, pO, jO, sO, oO),
        uO = (0, dO.k)("lightingOverride"),
        qO = !(0, UO.C)(uO);
      let xO = "settingsMenu:enableLighting";
      qO && (xO = uO ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const NO = OO => {
          var yO, EO;
          const kO = null !== (yO = OO.antiAliasing) && void 0 !== yO ? yO : wO.antiAliasing,
            LO = null !== (EO = OO.useWebGpu) && void 0 !== EO ? EO : wO.useWebGpu,
            zO = kO !== cO.current || LO !== FO.current;
          VO(zO ? CO.l : null)
        },
        IO = (0, dO.k)("fogChunkDistanceOverride"),
        YO = (0, dO.k)("fogBlockDistanceOverride"),
        XO = !(0, UO.C)(IO) || !(0, UO.C)(YO),
        aO = XO ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [rO, AO] = (0, KO.c)(nO),
        [eO, SO] = (0, sE.b)(nO),
        MO = gO("settingsMenu:chunkLoadDistanceDeviceLimit"),
        Oy = Math.min(null !== (yO = QO("chunkHorizAddDist")) && void 0 !== yO ? yO : nO[0], eO),
        [yy] = (0, kO.useState)((() => (0, GO.k)("chunkHorizAddDist"))),
        [Ey] = (0, kO.useState)((() => (0, GO.k)("chunkVertAddDist"))),
        ky = !XO && (0, GO.d)(wO, Oy);
      return (0, WO.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, WO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, WO.jsx)(CO.i, {
            name: gO("settingsMenu:horizontalChunkLoadDistance"),
            min: nO[0],
            max: rO,
            selectableMax: eO,
            cappedNote: MO,
            cappedNoteOnPush: !0,
            formatLabel: (0, GO.j)(eO, yy, nO),
            step: 1,
            initValue: Oy,
            onChange: OO => {
              !0 === QO("showFog") && OO < QO("fogChunkDistance") && hO("fogChunkDistance", OO), hO("chunkHorizAddDist", OO, yy.toSave(OO, eO, nO)), ZE.l.Bh("updatedChunkLoadDist")
            },
            circleInfoText: gO("settingsMenu:chunkLoadDistanceInfo")
          }), (0, WO.jsx)(CO.i, {
            name: gO("settingsMenu:verticalChunkLoadDistance"),
            min: nO[1],
            max: AO,
            selectableMax: SO,
            cappedNote: MO,
            cappedNoteOnPush: !0,
            formatLabel: (0, GO.j)(SO, Ey, nO),
            step: 1,
            initValue: Math.min(null !== (LO = QO("chunkVertAddDist")) && void 0 !== LO ? LO : nO[1], SO),
            onChange: OO => {
              hO("chunkVertAddDist", OO, Ey.toSave(OO, SO, nO)), ZE.l.Bh("updatedChunkLoadDist")
            },
            circleInfoText: gO("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, WO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, WO.jsx)(CO.d, {
            label: gO(aO),
            checked: wO.showFog,
            onClick: OO => {
              tO.e.setClientEscMenuOptions({
                showFog: OO
              })
            },
            disabled: XO,
            className: vy()({
              SettingBoxWarning: ky
            })
          }), (0, WO.jsx)(CO.i, {
            name: gO("settingsMenu:fogChunkDistance"),
            min: nO[0],
            max: KE.i.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (zO = wO.fogChunkDistance) && void 0 !== zO ? zO : nO[0],
            onChange: OO => {
              tO.e.setClientEscMenuOptions({
                fogChunkDistance: OO
              }), ZE.l.Bh("fogChunkDistanceChanged", OO)
            },
            circleInfoText: gO("settingsMenu:fogChunkDistanceInfo"),
            disabled: XO || !1 === QO("showFog"),
            className: vy()({
              SettingBoxWarning: ky
            })
          }), ky && (0, WO.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: gO("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, WO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, WO.jsx)(vE.e, {}), (0, WO.jsx)(pE.e, {})]
        }), (0, WO.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, WO.jsx)(CO.d, {
            label: gO("settingsMenu:chunkFadeIn"),
            checked: wO.chunkFadeIn,
            onClick: OO => {
              tO.e.setClientEscMenuOptions({
                chunkFadeIn: OO
              })
            },
            circleInfoText: gO("settingsMenu:chunkFadeInInfo")
          }), PO.devTools.supports("chunkBorders") && (0, WO.jsx)(CO.d, {
            label: gO("settingsMenu:showChunkBorders"),
            checked: wO.showChunkBorders,
            onClick: OO => {
              tO.e.setClientEscMenuOptions({
                showChunkBorders: OO
              })
            },
            circleInfoText: gO("settingsMenu:showChunkBordersInfo")
          }), (0, WO.jsx)(CO.d, {
            label: gO(xO),
            checked: wO.enableLighting,
            onClick: OO => {
              tO.e.setClientEscMenuOptions({
                enableLighting: OO
              })
            },
            disabled: qO
          }), (0, WO.jsx)(CO.d, {
            label: gO("settingsMenu:disableViewBobbing"),
            checked: wO.disableBobbing,
            onClick: OO => {
              tO.e.setClientEscMenuOptions({
                disableBobbing: OO
              })
            },
            circleInfoText: gO("settingsMenu:disableViewBobbingInfo")
          }), (0, WO.jsx)(CO.d, {
            label: gO("settingsMenu:antiAliasing"),
            checked: wO.antiAliasing,
            onClick: OO => {
              NO({
                antiAliasing: OO
              }), (0, mE.i)("antiAliasing"), tO.e.setClientEscMenuOptions({
                antiAliasing: OO
              })
            },
            circleInfoText: gO("settingsMenu:antiAliasingInfo")
          }), (0, WO.jsx)(CO.d, {
            label: gO("settingsMenu:pixelSmoothing"),
            checked: wO.pixelSmoothing,
            onClick: OO => {
              tO.e.setClientEscMenuOptions({
                pixelSmoothing: OO
              })
            },
            circleInfoText: gO("settingsMenu:pixelSmoothingInfo")
          }), (0, WO.jsx)(CO.d, {
            label: gO("settingsMenu:distantNametags"),
            checked: (0, jE.b)(),
            onClick: OO => {
              tO.e.set({
                showDistantNametags: OO
              })
            },
            circleInfoText: gO("settingsMenu:distantNametagsInfo")
          }), (0, WO.jsx)(CO.d, {
            label: gO(TO.translationKey),
            checked: TO.checked,
            onClick: OO => {
              NO({
                useWebGpu: OO
              }), tO.e.setWebGpuSettingByToggle(OO)
            },
            circleInfoText: gO("settingsMenu:newWebGpuInfo"),
            disabled: TO.disabled
          })]
        })]
      })
    }
    var TE = EO(11775),
      uE = (EO(37939), EO(37946)),
      qE = EO(11792),
      xE = EO(37952),
      NE = EO(37966),
      IE = EO(37980),
      YE = EO(37992),
      XE = EO(37999),
      aE = EO(38003);
    let CE = "sky";

    function PE() {
      const {
        t: OO
      } = (0, HO.B)(), {
        isTouchScreen: yO,
        gameState: EO,
        clientEscMenuOptions: LO
      } = (0, tO.r)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), zO = (0, aE.i)(), [nO, dO] = (0, kO.useState)(CE), BO = OO => {
        CE = OO, dO(OO)
      }, [QO, hO] = (0, kO.useState)(!1);
      return (0, WO.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, WO.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, WO.jsx)(YE.c, {
            className: "CrosshairPreviewStage",
            settings: zO,
            touch: yO,
            backdrop: nO,
            label: OO("crosshairSettings:preview"),
            children: (0, WO.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, WO.jsx)(IE.e, {
                backdrop: nO,
                onChange: BO
              }), (0, WO.jsxs)(IO.X, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  hO(!0)
                },
                children: [(0, WO.jsx)(YO.c, {
                  name: "expand"
                }), " ", OO("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, WO.jsx)("div", {
          className: "SettingBox",
          children: (0, WO.jsx)(IE.g, {
            settings: zO,
            touch: yO,
            backdrop: nO,
            onChange: aE.d
          })
        }), (0, WO.jsx)(XE.c, {
          settings: zO,
          onChange: aE.d
        }), yO && (0, WO.jsx)(qE.c, {
          note: (0, uE.g)(yO, LO.touchActionButtons) ? OO("crosshairSettings:touchNote") : void 0
        }), (0, WO.jsx)(xE.b, {
          settings: zO,
          onChange: aE.d
        }), QO && (0, WO.jsx)(NE.d, {
          settings: zO,
          touch: yO,
          backdrop: nO,
          onBackdrop: BO,
          inGame: "inGame" === EO,
          onChange: aE.d,
          onClose: () => {
            hO(!1)
          }
        })]
      })
    }
    var rE = EO(11784),
      WE = EO(7470),
      AE = EO(38012),
      eE = EO(37701),
      SE = (EO(38035), EO(37696)),
      ME = EO(1986),
      Ok = EO(4740),
      yk = EO(38037),
      Ek = EO(38039),
      kk = EO(38048),
      Lk = EO(38056);

    function zk(OO, yO, EO) {
      return OO.attachmentsRefused && yO > 0 ? "feedback:sentWithoutAttachments" : OO.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : Ek.w[EO]
    }

    function nk(OO) {
      let {
        onSent: yO
      } = OO;
      const {
        t: EO
      } = (0, HO.B)(), {
        gameState: LO
      } = (0, tO.r)(["gameState"]), zO = (0, SE.o)(), [nO] = (0, kO.useState)(yk.f), {
        opened: dO
      } = nO, [BO, QO] = (0, kO.useState)(dO.kind), [hO, VO] = (0, kO.useState)(dO.categories), [gO, wO] = (0, kO.useState)(dO.severities), [bO, DO] = (0, kO.useState)(dO.text), [UO, RO] = (0, kO.useState)(dO.game), [KO, cO] = (0, kO.useState)([]), [FO, fO] = (0, kO.useState)(!1), [GO, ZO] = (0, kO.useState)(null), [vO, JO] = (0, kO.useState)(0), pO = (0, kO.useRef)(!0), mO = (0, kO.useRef)(!1), jO = (0, kO.useRef)(dO);
      jO.current = {
        kind: BO,
        categories: hO,
        severities: gO,
        text: bO,
        game: UO
      }, (0, kO.useEffect)((() => () => {
        pO.current = !1, mO.current || (0, yk.j)(jO.current, nO)
      }), [nO]);
      const sO = "bug" === BO,
        oO = hO[BO],
        iO = gO[BO],
        lO = bO.trim(),
        TO = lO.length >= zO.minTextLength,
        uO = null !== oO && TO && !FO,
        qO = "inGame" !== LO,
        xO = (0, kk.d)(),
        NO = (0, Ek.p)(zO),
        YO = async () => {
          if (null === oO || !uO) return;
          fO(!0), ZO(null);
          const OO = UO.trim(),
            EO = {
              kind: BO,
              category: oO,
              ...null === iO ? {} : {
                severity: iO
              },
              text: lO,
              files: KO,
              ...qO && "" !== OO ? {
                game: OO
              } : {}
            },
            kO = jO.current;
          let LO;
          mO.current = !0, (0, yk.l)(kO, nO.owner);
          try {
            LO = await (0, SE.y)(EO)
          } catch (HO) {
            console.warn("The feedback form's report threw", HO), LO = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === LO.ok) return (0, yk.c)(kO), ME.k.showMessage({
            translationKey: zk(LO, KO.length, BO)
          }), void yO();
          if (!pO.current) {
            const OO = "disabled" === LO.reason ? "feedback:disabled" : (0, yk.d)(kO) ? "feedback:failedKept" : "feedback:failed";
            return void ME.k.showMessage({
              translationKey: OO
            })
          }
          const dO = function(OO, yO) {
            switch (OO.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return (0, Ek.s)(OO.refusal, yO);
              default:
                return "feedback:failed"
            }
          }(LO, zO);
          mO.current = !1, fO(!1), ZO(dO)
        }, XO = sO ? SE.g.map((OO => ({
          value: OO,
          label: EO(Ek.d[OO])
        }))) : SE.j.map((OO => ({
          value: OO,
          label: EO(Ek.l[OO])
        })));
      return (0, WO.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, WO.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: FO,
          children: (0, WO.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, WO.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, WO.jsx)(Ok.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: EO("feedback:title"),
                options: SE.l.map((OO => ({
                  value: OO,
                  label: EO(Ek.o[OO])
                }))),
                value: BO,
                onChange: QO
              })
            }), (0, WO.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, WO.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: EO("feedback:type")
              }), (0, WO.jsx)(EE.c, {
                options: XO,
                value: null !== oO && void 0 !== oO ? oO : "",
                placeholder: EO("feedback:chooseType"),
                disabled: FO,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: OO => {
                  if (sO && "social" === OO.value) return JO(vO + 1), void(0, Lk.d)(LO);
                  VO(sO ? {
                    ...hO,
                    bug: OO.value
                  } : {
                    ...hO,
                    feedback: OO.value
                  })
                }
              }, `${BO}-${vO}`)]
            }), (0, WO.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, WO.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: EO(Ek.C[BO])
              }), (0, WO.jsx)(Ok.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: EO(Ek.C[BO]),
                options: SE.q.map((OO => ({
                  value: OO,
                  label: EO(Ek.y[BO][OO])
                }))),
                value: iO,
                onChange: OO => {
                  wO({
                    ...gO,
                    [BO]: OO
                  })
                }
              })]
            }), qO && (0, WO.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, WO.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: EO("general:game")
              }), (0, WO.jsx)(aO.d, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: dO.game,
                placeholderText: EO("feedback:gamePlaceholder"),
                ariaLabel: EO("feedback:gamePlaceholder"),
                onValueChange: RO
              })]
            }), (0, WO.jsx)(aO.d, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: zO.maxTextLength,
              defaultValue: dO.text,
              placeholderText: EO(Ek.h[BO]),
              ariaLabel: EO(Ek.h[BO]),
              onValueChange: DO
            }), (0, WO.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, WO.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!TO && EO("feedback:tooShort", NO), TO && null === oO && EO("feedback:chooseTypeToSend")]
              }), (0, WO.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${bO.length} / ${zO.maxTextLength}`
              })]
            }), xO && (0, WO.jsx)(kk.c, {
              files: KO,
              onChange: cO,
              limits: zO,
              disabled: FO
            }), sO && (0, WO.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: EO("feedback:playerReportNote")
            })]
          })
        }), null !== GO && (0, WO.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: EO(GO, NO)
        }), (0, WO.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, WO.jsx)(IO.d, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              YO()
            },
            disabled: !uO,
            loading: FO,
            children: EO("feedback:send")
          })
        })]
      })
    }

    function dk() {
      const [OO, yO] = (0, kO.useState)(0);
      return (0, kO.useEffect)((() => {
        (0, eE.b)()
      }), []), (0, WO.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, WO.jsx)(nk, {
          onSent: () => {
            yO((OO => OO + 1))
          }
        }, OO)
      })
    }

    function Bk() {
      return Promise.all([EO.e(104), EO.e(176), EO.e(175), EO.e(171), EO.e(341)]).then((() => EO(43402))).then((OO => ({
        default: OO.ShaderPackCategory
      })), (OO => (console.error("Failed to load the shader pack settings", OO), {
        default: Hk
      })))
    }

    function Hk() {
      const {
        t: OO
      } = (0, HO.B)();
      return (0, WO.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: OO("shaderPack:tabLoadFailed")
      })
    }
    const Qk = (0, kO.lazy)((() => EO.e(339).then((() => EO(43385))).then((OO => ({
        default: OO.BloxdInformation
      }))))),
      hk = (0, kO.lazy)(Bk);

    function Vk() {
      const OO = new Date,
        yO = 6 * (OO.getMonth() + OO.getDate()) % DO.x.length;
      return [...DO.x, ...DO.x].slice(yO, yO + 6)
    }

    function tk() {
      const {
        t: OO
      } = (0, HO.B)(), [yO] = (0, kO.useState)(Vk);
      return (0, WO.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, WO.jsxs)("div", {
          className: "SettingBox",
          children: [(0, WO.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: OO("settingsMenu:unblockedDomainsDescription")
          }), (0, WO.jsx)("div", {
            className: "AlternativeDomainsList",
            children: yO.map((OO => (0, WO.jsxs)(IO.d, {
              onClick: () => {
                window.open(`https://${OO}`)
              },
              children: [(0, WO.jsx)(YO.c, {
                name: "arrow-up-right-from-square"
              }), " ", OO]
            }, OO)))
          })]
        })
      })
    }
    const gk = (0, kO.memo)((function(OO) {
      let {
        tab: yO,
        inGame: EO,
        minChunkAddDist: LO,
        setApplySettingsCallback: zO
      } = OO;
      switch (yO) {
        case "account":
          return (0, WO.jsx)(My, {
            inGame: EO
          });
        case "general":
          return (0, WO.jsx)(BE, {
            inGame: EO
          });
        case "audio":
          return (0, WO.jsx)(QE, {});
        case "notifications":
          return (0, WO.jsx)(RE, {});
        case "graphics":
          return (0, WO.jsx)(lE, {
            minChunkAddDist: LO,
            getValue: GO.f,
            onChange: GO.l,
            setApplySettingsCallback: zO
          });
        case "texturePack":
          return (0, WO.jsx)(WE.e, {});
        case "fV":
          return (0, WO.jsx)(kO.Suspense, {
            fallback: (0, WO.jsx)(XO.d, {}),
            children: (0, WO.jsx)(hk, {
              setApplySettingsCallback: zO
            })
          });
        case "controls":
          return (0, WO.jsx)(TE.f, {});
        case "crosshair":
          return (0, WO.jsx)(PE, {});
        case "controller":
          return (0, WO.jsx)(rE.b, {});
        case "information":
          return (0, WO.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, WO.jsx)("div", {
              className: "SettingBox",
              children: (0, WO.jsx)(kO.Suspense, {
                fallback: null,
                children: (0, WO.jsx)(Qk, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, WO.jsx)(tk, {});
        case "replayViewer":
          return (0, WO.jsx)(AE.d, {});
        case "developerTools":
          return (0, WO.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, WO.jsx)(AO, {
              setApplySettingsCallback: zO
            })
          });
        case "feedback":
          return (0, WO.jsx)(dk, {})
      }
    }));

    function wk(OO) {
      return OO ? "general" : "account"
    }
    const bk = new Map,
      Dk = [2, 2],
      Uk = (0, kO.memo)((function(OO) {
        let {
          show: yO
        } = OO;
        const {
          gameState: EO,
          openSettingsCategory: LO
        } = (0, tO.r)(["gameState", "openSettingsCategory"]), {
          userContext: ZO
        } = (0, zO.d)(), {
          t: JO
        } = (0, HO.B)(), mO = (0, qO.d)(), jO = (0, kO.useContext)(xO.l).tabs, [sO, iO] = (0, kO.useState)(null), lO = (0, kO.useRef)(null), YO = (0, dO.k)("minChunkAddDist"), XO = "inGame" === EO, [aO, CO] = (0, kO.useState)({
          tab: wk(XO),
          seq: 0
        }), PO = (0, kO.useRef)(0), [rO, AO] = (0, kO.useState)(null), eO = (0, kO.useRef)(rO);
        eO.current = rO;
        const [SO, MO] = (0, kO.useState)(!1), Oy = (0, kO.useRef)(null), yy = (0, bO.k)(VO.f, (0, VO.d)()), Ey = (OO, yO, EO) => {
          switch (OO) {
            case "replayViewer":
              return XO;
            case "developerTools":
              return (0, nO.e)(ZO);
            case "texturePack":
              return BO.featureFlags.settings.canChangeTexturePack;
            case "fV":
              return BO.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return BO.featureFlags.useSocialFeatures || null !== ZO.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== RO.siteUsed;
            case "controller":
              return BO.featureFlags.useControllerSupport && (yy || "controller" === yO);
            case "feedback":
              return EO;
            default:
              return !0
          }
        }, ky = aO.tab, Ly = Object.keys(FO.b).filter((OO => Ey(OO, ky, mO || SO))), zy = Ly.includes(ky) ? ky : wk(XO), [ny, dy] = (0, kO.useState)(!1);
        if (ny !== yO && (dy(yO), PO.current++, yO)) {
          const OO = tO.e.get("openSettingsCategory");
          Oy.current = OO, MO(mO);
          const yO = (0, fO.k)() ? bk.get(XO) : void 0,
            EO = null !== OO && void 0 !== OO ? OO : yO;
          CO({
            tab: void 0 !== EO && Ey(EO, EO, mO) ? EO : wk(XO),
            seq: aO.seq + 1
          }), AO(null)
        }(0, bO.g)("toggleFullCoordinateOverlay", (() => {
          const OO = (0, GO.f)("showCoordinates") && (0, GO.f)("showChunkCoordinates") && (0, GO.f)("showFPS");
          (0, GO.l)("showCoordinates", !OO), (0, GO.l)("showChunkCoordinates", !OO), (0, GO.l)("showFPS", !OO)
        }));
        const By = null !== sO && void 0 !== sO ? sO : jO;
        (0, kO.useEffect)((() => {
          if (yO && null !== By) return function(OO) {
            if (pO) return () => {};
            let yO = null,
              EO = null;
            const kO = () => {
                var OO;
                null !== EO && (clearTimeout(EO), EO = null), null === (OO = yO) || void 0 === OO || OO.disconnect(), yO = null
              },
              LO = () => {
                const yO = oO(OO);
                null !== yO && (pO = !0, kO(), (0, vO.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: uO(window.location.hostname, TO(yO))
                }))
              };
            return EO = setTimeout((() => {
              EO = null, LO(), pO || (yO = new MutationObserver(LO), yO.observe(OO, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), kO
          }(By)
        }), [yO, By]), (0, kO.useLayoutEffect)((() => {
          null !== lO.current && (lO.current.scrollTop = 0)
        }), [aO.seq]), (0, kO.useEffect)((() => {
          if ((0, UO.C)(YO)) return;
          const [OO, yO] = (0, hO.g)(), [EO, kO] = (0, KO.c)(YO), LO = (0, cO.c)(YO[0], OO, EO), zO = (0, cO.c)(YO[1], yO, kO);
          QO.gameBridge.send("setChunkAddDistance", {
            horizontal: LO,
            vertical: zO
          })
        }), [YO]);
        const Hy = (0, kO.useCallback)((OO => {
            AO((() => OO))
          }), []),
          Qy = (0, kO.useRef)(!1),
          hy = (0, kO.useCallback)((async () => {
            const OO = eO.current;
            if (null !== OO) {
              eO.current = null, AO(null), Qy.current = !0;
              try {
                await OO()
              } finally {
                Qy.current = !1
              }
            }
          }), []),
          Vy = (0, kO.useCallback)((async OO => {
            bk.set(XO, OO);
            const yO = ++PO.current;
            OO !== zy && await hy(), yO === PO.current && CO((yO => ({
              tab: OO,
              seq: yO.seq + 1
            })))
          }), [XO, zy, hy]);
        return (0, kO.useEffect)((() => {
          if (null !== LO) {
            if (tO.e.set({
                openSettingsCategory: null
              }), Oy.current === LO) return Oy.current = null, void bk.set(XO, LO);
            Vy(LO)
          }
        }), [LO, XO, Vy]), (0, kO.useEffect)((() => {
          if (yO) return gO.c.registerStepBack((() => !!Qy.current || null !== eO.current && (hy().then((() => {
            (0, wO.u)(gO.c.stack()) === DO.m.SETTINGS && gO.c.back()
          })), !0)))
        }), [yO, hy]), yO ? (0, WO.jsx)(NO.g, {
          tabs: Ly.map((OO => ({
            value: OO,
            icon: FO.b[OO].icon,
            label: JO(FO.b[OO].displayName)
          }))),
          value: zy,
          ariaLabel: JO("general:settings"),
          swipeable: !0,
          tabsRef: iO,
          onChange: OO => {
            Vy(OO)
          },
          children: (0, WO.jsx)("div", {
            ref: lO,
            className: "SettingsMenu",
            children: (0, WO.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, WO.jsx)(gk, {
                tab: zy,
                inGame: XO,
                minChunkAddDist: null !== YO && void 0 !== YO ? YO : Dk,
                setApplySettingsCallback: Hy
              }, zy), null !== rO && (0, WO.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, WO.jsx)(IO.d, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    hy()
                  },
                  children: JO("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var Rk = EO(38060),
      Kk = EO(38069),
      ck = EO(6501),
      Fk = EO(5922),
      fk = EO(6029),
      Gk = EO(38075),
      Zk = EO(38149),
      vk = (EO(38064), EO(38151)),
      Jk = EO(4096),
      pk = EO(37724);
    const mk = (0, kO.lazy)((() => Promise.resolve().then((() => EO(6736))).then((OO => OO.inGameUiLoaded().then((() => ({
        default: OO.Lobbyleaderboard
      }))))))),
      jk = (0, kO.lazy)((() => Promise.all([EO.e(312), EO.e(342), EO.e(336)]).then((() => EO(43431))).then((OO => ({
        default: OO.LobbyManageView
      })))));

    function sk(OO) {
      let {
        show: yO
      } = OO;
      return yO ? (0, WO.jsx)(ik, {}) : null
    }

    function ik() {
      const {
        t: OO
      } = (0, HO.B)(), yO = (0, Jk.e)();
      return (0, WO.jsxs)(kO.Suspense, {
        fallback: (0, WO.jsx)("div", {
          className: "CharacterCustomisationLoading",
          children: (0, WO.jsx)(XO.d, {})
        }),
        children: [yO && (0, WO.jsx)(jk, {
          leaderboard: (0, WO.jsx)(mk, {})
        }), !yO && (0, WO.jsxs)(NO.c, {
          children: [(0, WO.jsx)(pk.e, {
            tabs: [{
              value: "leaderboard",
              icon: "trophy",
              label: OO("lobbyManage:leaderboard")
            }],
            value: "leaderboard",
            ariaLabel: OO("general:lobby"),
            onChange: () => {}
          }), (0, WO.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            children: [(0, WO.jsx)(vk.b, {}), (0, WO.jsx)(mk, {})]
          })]
        })]
      })
    }
    var lk = EO(4234),
      Tk = EO(11756),
      uk = EO(1468),
      qk = EO(4794),
      xk = EO(4978),
      Nk = EO(681),
      Ik = EO(4606),
      Yk = EO(5274),
      Xk = EO(4028),
      ak = EO(1079),
      Ck = EO(38158);
    const Pk = {
      radius: 50,
      min: 36,
      max: 70
    };

    function rk() {
      const {
        userContext: OO
      } = (0, zO.d)(), yO = (0, kO.useRef)(null), EO = (0, Yk.c)("pauseMenu"), LO = (0, ak.i)("(max-aspect-ratio: 2/3)"), [nO, dO] = (0, kO.useState)(!1), [BO, HO] = (0, kO.useState)(!1), [QO, hO] = (0, kO.useState)(!1), VO = (0, kO.useCallback)((OO => {
        yO.current = OO, dO(null !== OO), null === OO && HO(!1)
      }), []), tO = (0, kO.useMemo)((() => {
        var yO;
        return {
          name: OO === MO.NULL_USER_CONTEXT ? "" : OO.getPlayerName(),
          ranks: OO.getPlayerRanks(),
          nameColour: null !== (yO = OO.getPlayerCosmetics().nameColour) && void 0 !== yO ? yO : Nk.e
        }
      }), [OO]), gO = OO.getPlayerCosmetics(), wO = JSON.stringify(gO);
      (0, kO.useEffect)((() => {
        var OO;
        null !== (OO = yO.current) && void 0 !== OO && OO.isReady() && yO.current.setAllCosmetics(gO)
      }), [wO]);
      const bO = (0, WO.jsx)("div", {
          className: "PauseMenuCharacterFallback",
          children: (0, WO.jsx)(Xk.d, {
            cosmetics: gO
          })
        }),
        DO = (0, WO.jsx)("div", {
          className: "PauseMenuCharacterLoading",
          children: (0, WO.jsx)(XO.d, {})
        });
      if (EO || QO) return (0, WO.jsx)("div", {
        className: "PauseMenuCharacter",
        children: bO
      });
      const UO = nO && !BO;
      return (0, WO.jsx)("div", {
        className: vy()("PauseMenuCharacter", {
          Undressed: UO
        }),
        children: (0, WO.jsxs)(kO.Suspense, {
          fallback: DO,
          children: [(0, WO.jsx)(Ik.b, {
            ref: VO,
            owner: "pauseMenu",
            nametag: tO,
            zoom: LO ? void 0 : Pk,
            still: !(0, Ck.w)(gO),
            onReady: () => {
              yO.current.setAllCosmetics(gO)
            },
            onDrawn: () => {
              HO(!0)
            },
            onSetupFailed: () => {
              hO(!0)
            }
          }), UO && DO]
        })
      })
    }
    var Wk = EO(2498),
      Ak = EO(4123),
      ek = EO(38175);

    function Sk(OO) {
      let {
        canInvite: yO
      } = OO;
      const {
        t: EO
      } = (0, HO.B)(), {
        shownLobbyName: kO
      } = (0, Wk.k)("connectedGame"), LO = (0, ek.d)();
      return (0, WO.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, WO.jsx)(Mk, {
          gameTitle: LO,
          lobbyName: kO
        }), yO && (0, WO.jsxs)(IO.X, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: Ak.g,
          children: [(0, WO.jsx)(YO.c, {
            name: "user-plus"
          }), EO("general:invite")]
        })]
      })
    }

    function Mk(OO) {
      let {
        gameTitle: yO,
        lobbyName: EO
      } = OO;
      const LO = (0, kO.useRef)(null),
        [zO, nO] = (0, kO.useState)("closed"),
        [dO, BO] = (0, kO.useState)(!1);
      (0, kO.useLayoutEffect)((() => {
        const OO = LO.current,
          yO = new ResizeObserver((() => {
            const yO = Array.from(OO.children).some((OO => OO.scrollWidth > OO.clientWidth));
            BO(yO), yO || nO("closed")
          }));
        return yO.observe(OO), () => {
          yO.disconnect()
        }
      }), [yO, EO]);
      const HO = "closed" !== zO && dO;
      return (0, WO.jsxs)("div", {
        className: vy()("PauseMenuGameNames", {
          Expandable: dO
        }),
        ...dO ? (0, IO.gb)() : {},
        "aria-expanded": dO ? "open" === zO : void 0,
        onClick: dO ? () => {
          nO("open" === zO ? "closing" : "open")
        } : void 0,
        children: [(0, WO.jsxs)("div", {
          ref: LO,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === zO || void 0,
          children: [(0, WO.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === yO && (0, WO.jsx)(XO.d, {}), yO]
          }), EO && (0, WO.jsxs)(WO.Fragment, {
            children: [(0, WO.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, WO.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: EO
            })]
          })]
        }), HO && (0, WO.jsxs)("div", {
          className: vy()("PauseMenuGameNamesFull", {
            Closing: "closing" === zO
          }),
          onAnimationEnd: () => {
            "closing" === zO && nO("closed")
          },
          children: [(0, WO.jsxs)("div", {
            children: [null === yO && (0, WO.jsx)(XO.d, {}), yO]
          }), EO && (0, WO.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: EO
          })]
        })]
      })
    }
    var OL = EO(1273),
      yL = EO(1256),
      EL = EO(3875);

    function kL() {
      const {
        t: OO
      } = (0, HO.B)();
      return (0, RO.isDiscordClient)() ? (0, WO.jsx)(IO.N, {
        onClick: () => {
          (0, Ny.p)()
        },
        children: (0, WO.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, WO.jsx)(YO.c, {
            name: "right-from-bracket"
          }), OO("settingsMenu:exitGame")]
        })
      }) : null
    }

    function LL() {
      const {
        t: OO
      } = (0, HO.B)(), {
        userContext: yO,
        isUserContextUpdating: EO
      } = (0, zO.d)(), kO = (0, dy.e)({
        enabled: !EO && !yO.isLoggedIn()
      });
      return null === kO || 0 === kO.length ? null : (0, WO.jsx)(IO.d, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          gO.c.openAccountSettings()
        },
        children: (0, WO.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, WO.jsx)(YO.c, {
            name: "triangle-exclamation"
          }), OO("auth:login")]
        })
      })
    }

    function zL() {
      const {
        userContext: OO
      } = (0, zO.d)(), yO = OO.getPlayerCosmetics().profileEffect, EO = yO ? EL.c[yO] : void 0;
      return (0, WO.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [EO && (0, WO.jsx)(EO, {
          simple: !0
        }), (0, OL.e)().motion && (0, WO.jsx)(yL.e, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var nL = EO(2400),
      dL = EO(38180),
      BL = EO(4268),
      HL = EO(4060),
      QL = EO(11572);
    const hL = (0, lk.b)() ? {
      Label: (0, kO.lazy)((() => Promise.all([EO.e(303), EO.e(334), EO.e(302), EO.e(314), EO.e(337), EO.e(335), EO.e(333)]).then((() => EO(43232))).then((OO => ({
        default: OO.AchievementsTabLabel
      }))))),
      Shown: (0, kO.lazy)((() => Promise.all([EO.e(303), EO.e(334), EO.e(302), EO.e(314), EO.e(337), EO.e(335), EO.e(333)]).then((() => EO(43232))).then((OO => ({
        default: OO.AchievementsTabShown
      })))))
    } : null;

    function VL(OO) {
      let {
        action: yO
      } = OO;
      const {
        isTouchScreen: EO
      } = (0, tO.r)(["isTouchScreen"]), kO = (0, fO.x)();
      return EO && !kO ? null : (0, WO.jsx)(nL.c, {
        className: "PauseMenuKey",
        noaAction: yO,
        padHidesKey: !0
      })
    }

    function tL(OO) {
      let {
        page: yO,
        icon: EO,
        Button: kO = IO.d,
        className: LO,
        title: zO,
        analyticsClick: nO,
        padDefaultFocus: dO,
        children: BO
      } = OO;
      return (0, WO.jsx)(kO, {
        className: LO,
        title: zO,
        analyticsClick: nO,
        padDefaultFocus: dO,
        padKey: `pauseMenu-${yO}`,
        touchPressOn: "pointerup",
        onClick: () => {
          gO.c.openPage(yO)
        },
        children: (0, WO.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, WO.jsx)(YO.c, {
            name: EO
          }), BO]
        })
      })
    }

    function gL(OO) {
      let {
        icon: yO,
        name: EO,
        padKey: kO,
        className: LO,
        analyticsClick: zO,
        onClick: nO,
        children: dO
      } = OO;
      return (0, WO.jsxs)(IO.X, {
        className: vy()("PauseMenuIconButton", LO),
        title: EO,
        analyticsClick: zO,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: kO,
        onClick: nO,
        children: [(0, WO.jsx)(YO.c, {
          name: yO
        }), EO && (0, WO.jsx)("span", {
          className: "VisuallyHidden",
          children: EO
        }), dO && (0, WO.jsx)("span", {
          className: "PauseMenuIconBadges",
          children: dO
        })]
      })
    }

    function wL(OO) {
      let {
        page: yO,
        labelled: EO = !1,
        ...kO
      } = OO;
      return EO ? (0, WO.jsxs)(tL, {
        page: yO,
        icon: kO.icon,
        className: kO.className,
        title: kO.name,
        analyticsClick: kO.analyticsClick,
        children: [kO.name && (0, WO.jsx)("span", {
          className: "PauseMenuIconName",
          children: kO.name
        }), kO.children]
      }) : (0, WO.jsx)(gL, {
        ...kO,
        padKey: `pauseMenu-${yO}`,
        onClick: () => {
          gO.c.openPage(yO)
        }
      })
    }

    function bL(OO) {
      let {
        show: yO
      } = OO;
      const {
        t: EO
      } = (0, HO.B)(), {
        gameState: LO
      } = (0, tO.r)(["gameState"]), zO = (0, xk.j)(), nO = (0, Ky.K)(), {
        view: QO
      } = (0, tE.w)(), hO = (0, HL.F)().length > 0, VO = !!(0, dO.k)("canCustomiseChar"), wO = (0, HL.C)(), bO = (0, dO.k)("lobbyLeaderboardInfo"), UO = (0, dO.k)("lobbyManage"), RO = (0, HL.A)(), KO = "dot" === nO || null === nO && "ready" === (null === QO || void 0 === QO ? void 0 : QO.kind), cO = "inGame" === LO, FO = !cO || VO, fO = hL && (0, WO.jsx)(wL, {
        page: DO.u,
        icon: "trophy",
        labelled: !cO,
        className: "PauseMenuAchievements",
        children: (0, WO.jsx)(kO.Suspense, {
          fallback: null,
          children: (0, WO.jsx)(hL.Label, {
            labelled: !cO
          })
        })
      });
      return (0, WO.jsxs)("div", {
        className: vy()("PauseMenuScroll", {
          PauseMenuHub: !cO
        }),
        style: yO ? void 0 : {
          display: "none"
        },
        children: [!cO && (0, WO.jsx)(zL, {}), (0, WO.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, WO.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, WO.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, WO.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, WO.jsx)(XO.d, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), cO && (0, WO.jsx)(Sk, {
                canInvite: hO
              })]
            }), cO && (0, WO.jsx)(IO.j, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                gO.c.close(), (0, uk.y)(uk.b)
              },
              children: (0, WO.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, WO.jsx)(YO.c, {
                  name: "play"
                }), EO("general:resume")]
              })
            }), (0, tE.m)(QO) && (0, WO.jsxs)(tL, {
              page: DO.m.COSMETIC_SHOP,
              icon: "store",
              Button: IO.F,
              children: [EO("store:title"), "new" === nO && (0, WO.jsx)(dL.e, {}), KO && (0, WO.jsx)("span", {
                className: "PauseMenuStoreDot"
              })]
            }), (0, WO.jsx)(tL, {
              page: DO.m.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !cO,
              children: EO("general:settings")
            }), cO && (0, WO.jsx)(IO.N, {
              className: "PauseMenuLeave",
              touchPressOn: "pointerup",
              onClick: () => {
                (0, Tk.e)()
              },
              children: (0, WO.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, WO.jsx)(YO.c, {
                  name: "right-from-bracket"
                }), EO("settingsMenu:exitGame")]
              })
            }), !cO && (0, WO.jsx)(LL, {}), !cO && (0, WO.jsx)(kL, {}), (0, WO.jsxs)("div", {
              className: vy()("PauseMenuIconRow", {
                PauseMenuIconRowLabelled: !cO
              }),
              children: [BO.featureFlags.useSocialFeatures && (0, WO.jsx)(wL, {
                page: DO.m.SOCIAL,
                icon: "user-group",
                name: EO("socialBar:social"),
                labelled: !cO,
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                children: (0, WO.jsx)(BL.e, {})
              }), zO && (0, WO.jsx)(wL, {
                page: DO.m.SEASON_PASS,
                icon: "ticket-perforated",
                name: cO ? (0, qk.H)(EO, zO.seasonId) : EO("seasonPass:title"),
                className: vy()({
                  PauseMenuChristmasButton: !cO && (0, OL.e)().theme
                }),
                labelled: !cO
              }), fO && hL && (0, WO.jsx)(kO.Suspense, {
                fallback: fO,
                children: (0, WO.jsx)(hL.Shown, {
                  children: fO
                })
              }), cO && (0, QL.e)({
                lobbyLeaderboardInfo: bO,
                lobbyManage: UO
              }) && (0, WO.jsx)(gL, {
                icon: HL.s.icon,
                name: EO("general:lobby"),
                padKey: `pauseMenu-${DO.m.LOBBY_LEADERBOARD}`,
                onClick: HL.s.open
              }), cO && wO && (0, WO.jsx)(gL, {
                icon: HL.y.icon,
                name: EO("general:tasksAndLeaderboards"),
                padKey: "pauseMenu-tasks",
                onClick: HL.y.open
              }), cO && RO && (0, WO.jsx)(gL, {
                icon: RO.icon,
                name: EO("general:codeEditor"),
                padKey: "pauseMenu-codeEditor",
                onClick: RO.open
              })]
            })]
          }), (0, WO.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [yO && (0, WO.jsx)(rk, {}), FO && (0, WO.jsxs)(tL, {
              page: DO.m.CUSTOMISATION,
              icon: "shirt",
              children: [EO("general:customize"), (0, WO.jsx)(VL, {
                action: "OpenCharacterCustomization"
              })]
            })]
          })]
        })]
      })
    }
    EO(4413), EO(38184);
    var DL = EO(4692),
      UL = EO(1868),
      RL = EO(3998),
      KL = EO(4449),
      cL = EO(4462),
      FL = EO(4374),
      fL = EO(1770),
      GL = EO(4579),
      ZL = EO(4455),
      vL = EO(4745),
      JL = EO(3104),
      pL = EO(4899),
      mL = EO(3099),
      jL = EO(38190),
      sL = EO(2998),
      oL = EO(4892),
      iL = EO(4907),
      lL = EO(4869),
      TL = EO(38199),
      uL = EO(38249),
      qL = EO(4594),
      xL = EO(38254),
      NL = EO(4331),
      IL = EO(38264),
      YL = EO(38273);
    const XL = {
        kind: "board"
      },
      aL = {
        display: "none"
      };
    let CL = !1;
    (0, Ky.x)(cL.prefetchBillingOfferings);
    const PL = (0, kO.memo)((function(OO) {
      var yO;
      let {
        show: EO
      } = OO;
      const {
        t: LO
      } = (0, HO.B)(), {
        userContext: nO
      } = (0, zO.d)(), dO = (0, Fy.usePurchasesAllowed)(), BO = nO !== MO.NULL_USER_CONTEXT, QO = (0, pL.n)(nO, EO), [hO, VO] = (0, DL.c)(), {
        page: wO,
        urlMode: bO,
        goTo: DO
      } = (0, mL.g)(), UO = function(OO) {
        return "superRank" === OO.kind ? "superRank" : "pack" === OO.kind ? OO.pack : null
      }(wO), {
        gameState: RO
      } = (0, tO.r)(["gameState"]), KO = (0, gO.e)(), cO = "landingPage" === RO;
      (0, jL.d)(EO && KO && cO, "pack" === wO.kind), (0, Uy.f)(EO), (0, kO.useEffect)((() => {
        KO && (0, cL.prefetchBillingOfferings)()
      }), [KO]), (0, kO.useEffect)((() => {
        KO && !EO && cO && (0, sL.A)()
      }), [KO, EO, cO]);
      const [FO, fO] = (0, kO.useState)(0), GO = (0, kO.useRef)(0), [ZO, JO] = (0, kO.useState)(null), [pO, mO] = (0, kO.useState)(null), [jO, sO] = (0, kO.useState)(null), [oO, iO] = (0, kO.useState)(null), [lO, TO] = (0, kO.useState)(0), uO = (0, kO.useRef)(null), qO = (0, kO.useRef)(null), [IO, YO] = (0, kO.useState)(!1), XO = (0, kO.useRef)(null), aO = (0, kO.useRef)(null), CO = (0, kO.useRef)(null), PO = (0, kO.useRef)(!1), rO = (0, Ky.I)(), AO = (0, kO.useRef)(0);

      function eO() {
        fO((OO => OO + 1))
      }(0, kO.useEffect)((() => {
        if (EO) {
          if (CL = !0, (0, Ky.q)(), rO && rO.seq !== AO.current) {
            var OO;
            AO.current = rO.seq, "loginResume" !== rO.source && (0, Ky.D)();
            const yO = (0, Ky.e)(rO);
            bO || DO(yO), iO(null !== (OO = rO.highlight) && void 0 !== OO ? OO : null);
            const EO = "newPlayerDeal" === rO.source || "loginResume" === rO.source && void 0 !== rO.highlight && (0, NL.f)(nO).includes(rO.highlight);
            TO((OO => EO ? OO + 1 : 0)), mO(null), "gift" === rO.mode && rO.giftRecipientName ? QO.choose(rO.giftRecipientName, "prefilled") : QO.clear(), "gift" !== rO.mode || rO.giftRecipientName || eO()
          }
        } else TO(0)
      }), [EO, rO]), (0, Ky.F)(EO, rO, (OO => {
        (0, vO.reportAnalyticsClick)({
          id: "store.open",
          value: OO
        })
      }));
      const SO = (0, NL.N)(),
        Oy = null !== oO && null === SO && null === (0, NL.j)((0, NL.c)(nO)) && (0, NL.f)(nO).includes(oO);
      (0, kO.useEffect)((() => {
        if (!oO) return;
        const OO = setTimeout((() => {
          iO(null)
        }), Oy ? 15e3 : 4e3);
        return () => {
          clearTimeout(OO)
        }
      }), [oO, Oy]), (0, kO.useLayoutEffect)((() => {
        if (!EO) return aO.current = null, void(CO.current = null);
        var OO, yO;
        if (UO) return aO.current = UO, void(null === (OO = qO.current) || void 0 === OO || null === (yO = OO.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === yO || yO.focus());
        const kO = uO.current;
        if (kO && aO.current) {
          const OO = CO.current;
          null !== OO && (kO.scrollTop = OO);
          const yO = kO.querySelector(`[data-store-item="${aO.current}"]`);
          if (yO) {
            const EO = yO.getBoundingClientRect(),
              LO = kO.getBoundingClientRect();
            yO.focus({
              preventScroll: null !== OO && EO.bottom > LO.top && EO.top < LO.bottom
            })
          }
          aO.current = null
        }
      }), [UO, EO]), (0, kO.useEffect)((() => {
        mO(null)
      }), [QO.query, UO]), (0, kO.useEffect)((() => {
        if (!jO) return;
        const OO = setTimeout((() => {
          sO(null)
        }), 8e3);
        return () => {
          clearTimeout(OO)
        }
      }), [jO]);
      const yy = nO.superRankInfo,
        Ey = nO.getOwnedCosmeticPacks(),
        Ly = (0, JL.p)(QO.query),
        zy = (0, JL.g)({
          mode: Ly,
          playerKnown: BO,
          superRankInfo: yy,
          soldTierId: (0, Vy.t)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: Ey,
          packs: UL.p,
          recipient: QO.recipient
        }),
        ny = nO.isLoggedIn();
      (0, kO.useEffect)((() => {
        if (!ny || !EO) return;
        const OO = (0, NL.f)(nO),
          yO = (0, Ky.D)((yO => !0 !== yO.newPlayerDeal && !OO.includes(yO.item))),
          kO = yO && (0, JL.l)(yO, UL.p);
        yO && kO && ((0, vO.reportAnalyticsClick)({
          id: "store.login_resume",
          value: yO.item
        }), (0, Ky.r)(kO))
      }), [ny, EO]);
      const dy = EO && "gift" === Ly,
        By = (0, kO.useRef)(dy);
      By.current = dy;
      const Hy = "none" !== QO.recipient.status,
        Qy = (0, kO.useRef)(!1);
      (0, kO.useEffect)((() => {
        dy ? Hy && !Qy.current && (Qy.current = !0, (0, YL.b)((() => By.current))) : Qy.current = !1
      }), [dy, Hy]);
      const hy = (0, JL.s)({
        superRankDaysLeft: zy.superRankDaysLeft,
        openedThisSession: CL || EO,
        seenNewItems: (0, Ky.p)()
      });
      (0, kO.useEffect)((() => {
        (0, Ky.A)(hy)
      }), [hy]);
      const ty = "self" === Ly,
        gy = (0, xL.e)(EO, EO && ty && "board" === wO.kind);
      if (!EO || !dO) return IO && YO(!1), null;
      const wy = VO > hO,
        by = wy && hO <= 700,
        Dy = !by && VO <= 420,
        Ry = "gift" === Ly ? (0, JL.k)(QO.recipient) : null,
        cy = null !== ZO,
        fy = "gift" === Ly ? {
          name: Ry,
          cosmetics: QO.recipientCosmetics,
          gift: !0
        } : {
          name: BO && nO.getPlayerName() || null,
          cosmetics: nO.getPlayerCosmetics(),
          gift: !1
        };

      function Gy(OO, yO) {
        (0, vO.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${yO?"gift":"self"}:${OO}`
        }), yO && (QO.recordGift(yO.name, OO), Zy(yO))
      }

      function Zy(OO) {
        (0, pL.k)({
          name: OO.name,
          cosmetics: OO.cosmetics
        }), DO(XL), sO((yO => {
          var EO;
          return {
            name: OO.name,
            seq: (null !== (EO = null === yO || void 0 === yO ? void 0 : yO.seq) && void 0 !== EO ? EO : 0) + 1
          }
        }))
      }
      async function py(OO) {
        var yO, EO;
        if (PO.current) return;
        mO(null), iO(null);
        const kO = "gift" === Ly ? {
          name: (0, JL.k)(QO.recipient),
          cosmetics: QO.recipientCosmetics
        } : null;
        if (kO && !kO.name) return void eO();
        const LO = "superRank" === OO ? (0, Vy.t)(Date.now()).id : (0, RL.e)(OO),
          zO = (0, Ky.m)();
        PO.current = !0;
        const nO = await (0, ZL.i)(LO, null !== (yO = null === kO || void 0 === kO ? void 0 : kO.name) && void 0 !== yO ? yO : null, ky.e, zO);
        if (PO.current = !1, !nO) return;
        JO(OO);
        const dO = await FL.premiumCurrencyWalletStore.purchase(LO, null !== (EO = null === kO || void 0 === kO ? void 0 : kO.name) && void 0 !== EO ? EO : null, nO, zO);
        if (JO(null), dO) return dO === KL.b.rankTierNotSold && (0, Uy.c)(LO), void mO(dO);
        Gy(OO, kO), kO ? (0, vL.g)(nO) : (0, qL.b)(LO)
      }
      const my = vy()("Store", {
        StoreGift: "gift" === Ly,
        StorePortrait: by,
        StoreCompact: Dy
      });
      let jy = null;
      if ("pack" === wO.kind) {
        const OO = wO.pack,
          yO = zy.packs.find((yO => yO.pack === OO)),
          EO = "error" === QO.recipient.status ? QO.recipient.error : null,
          kO = null !== pO && void 0 !== pO ? pO : EO;
        jy = (0, WO.jsx)(NO.c, {
          ref: qO,
          className: "CosmeticShopContainer",
          children: (0, WO.jsx)(GL.b, {
            pack: OO,
            onBack: () => {
              DO(XL)
            },
            onPurchased: () => {
              Gy(OO, null)
            },
            giftCta: yO && (0, WO.jsx)(lL.g, {
              state: "gift" === Ly ? yO.state : "needsRecipient",
              item: OO,
              price: (sy = OO, "superRank" === sy ? (0, Vy.t)(Date.now()).price : (0, RL.h)(sy)),
              busy: cy,
              onAct: () => {
                py(OO)
              },
              onNeedRecipient: () => {
                XO.current ? XO.current.focus() : (DO(XL), eO())
              },
              highlight: oO === OO
            }),
            giftNote: kO && LO(kO),
            recipientInput: (0, WO.jsx)(iL.d, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: LO("socialBar:enterPlayerName"),
              giftRecipient: QO,
              inputRef: XO,
              text: QO.query
            }),
            onBuyForYourself: QO.clear,
            ownedPacks: Ey,
            startAsGift: "gift" === Ly,
            highlightCta: oO === OO
          }, OO)
        })
      }
      var sy;
      "superRank" === wO.kind && null !== zy.superRank && (jy = (0, WO.jsx)(NO.c, {
        ref: qO,
        className: vy()(my, "StoreDetailView"),
        children: (0, WO.jsx)(uL.e, {
          state: zy.superRank.state,
          daysLeft: zy.superRankDaysLeft,
          wearer: fy,
          mode: Ly,
          giftName: Ry,
          busy: cy,
          highlight: "superRank" === oO,
          purchaseError: pO,
          onBack: () => {
            DO(XL)
          },
          onChooseRecipient: () => {
            DO(XL), eO()
          },
          onAct: () => {
            py("superRank")
          }
        })
      }));
      const oy = null === jy;
      if (oy && !IO && YO(!0), !oy && !IO) return jy;
      const iy = (0, WO.jsx)(oL.e, {
        selfName: BO ? nO.getPlayerName() : "",
        giftRecipient: QO,
        suggestionsVersion: null !== (yO = null === jO || void 0 === jO ? void 0 : jO.seq) && void 0 !== yO ? yO : 0,
        pulseSignal: oy ? FO : 0,
        focusedSignalRef: GO,
        disabled: cy || !BO
      });
      return (0, WO.jsxs)(WO.Fragment, {
        children: [jy, (0, WO.jsx)(NO.c, {
          className: my,
          style: oy ? void 0 : aL,
          children: (0, WO.jsxs)("div", {
            ref: uO,
            className: "StoreScroller",
            onScroll: OO => {
              oy && (CO.current = OO.currentTarget.scrollTop)
            },
            children: [wy && iy, !wy && oy && (0, WO.jsx)(xO.j, {
              children: (0, WO.jsx)("div", {
                className: vy()("StoreBarControls", {
                  StoreCompact: Dy
                }),
                children: iy
              })
            }), jO && (0, WO.jsxs)(Jy.b, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                sO(null)
              },
              children: [(0, WO.jsx)(fL.c, {
                showSignal: jO.seq
              }), JL.c, " ", LO("store:giftSent", {
                name: jO.name
              })]
            }, jO.seq), !jO && pO && (0, WO.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: LO(pO)
            }), ty && gy.claimFailed, (0, WO.jsx)(TL.d, {
              layout: zy,
              hidden: !oy,
              mountAtOnce: null !== aO.current,
              bundleGift: "gift" === Ly ? {
                recipientName: Ry,
                lookingUp: "pending" === QO.recipient.status,
                busy: cy,
                onNeedRecipient: eO,
                onSent: OO => {
                  (0, vO.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), Zy({
                    name: OO,
                    cosmetics: QO.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, JL.u)(yy),
              busy: cy,
              highlightItem: oO,
              onOpen: function(OO) {
                (0, vO.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: OO
                }), DO((0, Ky.i)(OO))
              },
              onAct: py,
              onNeedRecipient: eO,
              dailyDropTile: ty && gy.tile,
              rankWearer: fy,
              portrait: by,
              dealBanner: "self" === Ly && null !== SO && (0, WO.jsx)(IL.e, {
                view: SO,
                highlight: oO,
                scrollSignal: lO,
                onScrolledIntoView: () => {
                  TO(0)
                }
              })
            }), gy.reveal]
          })
        })]
      })
    }));
    var rL = EO(11534),
      WL = EO(5303),
      AL = EO(2879),
      eL = EO(1973),
      SL = EO(1643),
      ML = EO(5004),
      Oz = EO(5148),
      yz = EO(5008),
      Ez = EO(5173),
      kz = EO(5161),
      Lz = EO(5236),
      zz = EO(5197),
      nz = EO(5032),
      dz = EO(5155),
      Bz = EO(4016),
      Hz = EO(2823),
      Qz = EO(2919),
      hz = EO(2510),
      Vz = EO(5135),
      tz = EO(5127),
      gz = EO(2973),
      wz = EO(1168),
      bz = EO(5245);

    function Dz(OO) {
      let {
        friends: yO,
        loading: EO,
        followsLeader: kO,
        showHiddenLocationWarning: LO
      } = OO;
      const {
        t: nO
      } = (0, HO.B)(), {
        userContext: dO
      } = (0, zO.d)();
      return (0, WO.jsxs)(bz.e, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, WO.jsx)(kz.i, {
          label: (0, WO.jsxs)(WO.Fragment, {
            children: [(0, WO.jsx)(YO.c, {
              name: hz.c
            }), " ", nO("socialBar:friends")]
          }),
          meta: (0, WO.jsxs)(WO.Fragment, {
            children: [(0, WO.jsx)(kz.e, {
              count: yO.length
            }), yO.length >= (0, py.b)(dO.getPlayerRanks()) && (0, WO.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: nO("socialBar:limitReached")
            })]
          })
        }), LO && (0, WO.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, WO.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, WO.jsx)(YO.c, {
              name: "info-circle"
            })
          }), (0, WO.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: nO("socialBar:locationIsHidden")
          })]
        }), EO && (0, WO.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, WO.jsx)(XO.d, {})
        }), !EO && 0 === yO.length && (0, WO.jsx)(Lz.e, {
          icon: "user-plus",
          children: nO("socialBar:noFriends")
        }), !EO && yO.length > 0 && (0, WO.jsx)("div", {
          className: "PlayerRows",
          children: (0, WO.jsx)(dz.b, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [yO],
            children: yO.map(((OO, EO) => (0, WO.jsx)(yz.f, {
              playerSocialPreview: OO,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: OO => {
                eL.e.removeFriendFromState(OO)
              },
              zIndex: yO.length - EO,
              children: (0, WO.jsx)(yz.d, {
                friend: OO,
                followsLeader: kO,
                analyticsSurface: "social_menu"
              })
            }, `${OO.name}_${OO.isError}`)))
          })
        })]
      })
    }
    var Uz = EO(5121);

    function Rz(OO) {
      let {
        show: yO
      } = OO;
      return yO ? (0, WO.jsx)(Kz, {}) : null
    }

    function Kz() {
      const {
        t: OO
      } = (0, HO.B)(), {
        followsLeader: yO,
        partyInformation: EO
      } = (0, AL.i)(), {
        loading: LO,
        friends: zO,
        requests: nO,
        invites: dO,
        sameNetwork: BO
      } = (0, eL.l)(), {
        hideSocialLocationFrom: QO
      } = (0, tO.r)(["hideSocialLocationFrom"]), hO = wz.l && (0, py.n)(QO), [VO, gO] = (0, kO.useState)(gz.n);
      (0, kO.useEffect)((() => {
        (0, gz.b)()
      }), []);
      const wO = nO.map((OO => OO.name)),
        {
          state: bO,
          recentRequesters: DO
        } = (0, nz.h)(),
        UO = new Map([...("loaded" === bO.status ? bO.recentPlayers : []).map((OO => [OO.preview.name, OO])), ...DO.map((OO => [OO.name, OO]))]);
      return (0, WO.jsx)(NO.c, {
        children: (0, WO.jsxs)("div", {
          className: "SocialMenu",
          children: [(0, WO.jsxs)("div", {
            className: "SocialMenuSide",
            children: [(0, WO.jsxs)(bz.e, {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, WO.jsx)(kz.i, {
                label: (0, WO.jsxs)(WO.Fragment, {
                  children: [(0, WO.jsx)(YO.c, {
                    name: "user-group"
                  }), " ", OO("socialBar:party")]
                })
              }), (0, WO.jsx)(ML.e, {}), !(0, Uz.c)() && (0, WO.jsx)(Oz.e, {
                title: OO("socialBar:inviteFriendsToParty"),
                players: (0, Oz.i)(zO, EO),
                areFriends: !0,
                surface: "party_box",
                shownBeforeMore: 3
              })]
            }), (0, WO.jsxs)(bz.e, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, WO.jsx)(kz.i, {
                label: (0, WO.jsxs)(WO.Fragment, {
                  children: [(0, WO.jsx)(YO.c, {
                    name: "user-plus"
                  }), " ", OO("socialBar:addFriend")]
                })
              }), (0, WO.jsx)(tz.b, {
                analyticsValue: "social_menu"
              }), (0, WO.jsx)(Vz.e, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), dO.length > 0 && (0, WO.jsxs)(bz.e, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, WO.jsx)(kz.i, {
                label: (0, WO.jsxs)(WO.Fragment, {
                  children: [(0, WO.jsx)(YO.c, {
                    name: "bell"
                  }), " ", OO("socialBar:invites")]
                }),
                meta: (0, WO.jsx)(kz.e, {
                  count: dO.length
                })
              }), dO.map((yO => (0, WO.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, WO.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, WO.jsx)(Bz.c, {
                    invite: yO
                  })
                }), (0, WO.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, WO.jsx)(Bz.f, {
                    invite: yO
                  })
                }), (0, WO.jsx)(IO.j, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, Hz.e)(yO)
                  },
                  analyticsClick: (0, Hz.g)(yO, !0, "social_menu"),
                  children: "playRequest" === yO.destination.kind ? OO("general:accept") : OO("general:join")
                }), (0, WO.jsx)(SL.g, {
                  tooltipInner: (0, WO.jsx)(WO.Fragment, {
                    children: OO("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, WO.jsx)(IO.g, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === VO || void 0 === VO ? void 0 : VO.kind) && VO.inviteId === yO.id,
                    onClick: () => {
                      eL.e.declineInvite(yO.id)
                    },
                    analyticsClick: (0, Hz.g)(yO, !1, "social_menu"),
                    children: (0, WO.jsx)(YO.c, {
                      name: "xmark"
                    })
                  })
                })]
              }, yO.id)))]
            }), (0, WO.jsxs)(bz.e, {
              className: "SocialMenuBox SocialMenuRequests",
              children: [(0, WO.jsx)(kz.i, {
                label: (0, WO.jsxs)(WO.Fragment, {
                  children: [(0, WO.jsx)(YO.c, {
                    name: hz.g
                  }), " ", OO("socialBar:requests")]
                }),
                meta: (0, WO.jsxs)(WO.Fragment, {
                  children: [(0, WO.jsx)(kz.e, {
                    count: nO.length
                  }), nO.length === py.u && (0, WO.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: OO("socialBar:limitReached")
                  })]
                })
              }), LO && (0, WO.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, WO.jsx)(XO.d, {})
              }), !LO && 0 === nO.length && (0, WO.jsx)(Lz.e, {
                icon: "user-check",
                children: OO("socialBar:noFriendRequests")
              }), !LO && nO.length > 0 && (0, WO.jsx)("div", {
                className: "PlayerRows",
                children: (0, WO.jsx)(dz.b, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [nO],
                  children: nO.map(((yO, EO) => {
                    const kO = UO.get(yO.name);
                    return (0, WO.jsxs)(yz.f, {
                      playerSocialPreview: yO,
                      zIndex: nO.length - EO,
                      padDefaultFocus: (0, gz.j)(VO, yO.name, EO),
                      status: kO && (0, WO.jsx)(zz.c, {
                        gameNameWithVariation: kO.gameNameWithVariation,
                        isPrivateLobby: kO.isPrivateLobby
                      }),
                      children: [(0, WO.jsx)(SL.g, {
                        tooltipInner: (0, WO.jsx)(WO.Fragment, {
                          children: OO("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, WO.jsx)(IO.d, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            gO((0, gz.f)(wO, EO)), (0, Qz.g)(yO.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, WO.jsx)(YO.c, {
                            name: "check"
                          })
                        })
                      }), (0, WO.jsx)(SL.g, {
                        tooltipInner: (0, WO.jsx)(WO.Fragment, {
                          children: OO("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, WO.jsx)(IO.g, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            gO((0, gz.f)(wO, EO)), (0, Qz.g)(yO.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, WO.jsx)(YO.c, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${yO.name}_${yO.isError}`)
                  }))
                })
              })]
            }), (0, WO.jsx)(zz.j, {}), wz.l && !LO && BO.length > 0 && (0, WO.jsxs)(bz.e, {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, WO.jsx)(kz.i, {
                label: (0, WO.jsxs)(WO.Fragment, {
                  children: [(0, WO.jsx)(YO.c, {
                    name: "wifi"
                  }), " ", OO("socialBar:sameNetwork")]
                }),
                meta: (0, WO.jsx)(kz.e, {
                  count: BO.length
                })
              }), (0, WO.jsx)(Ez.b, {
                players: BO,
                friends: zO,
                followsLeader: yO
              })]
            })]
          }), (0, WO.jsx)("div", {
            className: "SocialMenuSide",
            children: (0, WO.jsx)(Dz, {
              friends: zO,
              loading: LO,
              followsLeader: yO,
              showHiddenLocationWarning: hO
            })
          })]
        })
      })
    }
    var cz = EO(4833),
      Fz = EO(2982),
      fz = EO(4960),
      Gz = EO(38282),
      Zz = EO(38300),
      vz = EO(1118),
      Jz = EO(4802),
      pz = EO(38291);

    function mz(OO) {
      let {
        view: yO,
        claiming: EO
      } = OO;
      const {
        t: kO
      } = (0, HO.B)(), {
        userContext: LO
      } = (0, zO.d)(), {
        config: nO,
        state: dO,
        tier: BO,
        xpIntoTier: QO,
        xpForNextTier: hO,
        placeholder: VO
      } = yO, tO = Date.now(), gO = (0, fz.q)(yO, tO), wO = BO >= nO.tierCount, bO = !VO && gO && !wO && hO > 0, DO = hO > 0 && !wO ? Math.min(100, QO / hO * 100) : 100, UO = (0, fz.k)(yO, tO);
      return (0, WO.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, WO.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, WO.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, WO.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: kO("seasonPass:titleSeason", {
                season: (0, qk.H)(kO, dO.seasonId)
              })
            }), (0, WO.jsx)(SL.e, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, WO.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, WO.jsx)("li", {
                  children: kO("seasonPass:infoEarnXp", {
                    xp: Zz.d
                  })
                }), (0, WO.jsx)("li", {
                  children: kO("seasonPass:infoTiers", {
                    xp: nO.xpPerTier,
                    tiers: nO.tierCount
                  })
                }), (0, WO.jsx)("li", {
                  children: kO("seasonPass:infoTracks")
                }), (0, WO.jsx)("li", {
                  children: kO("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, WO.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, WO.jsx)(YO.c, {
              name: "hourglass"
            }), " ", gO ? kO("seasonPass:endsIn", {
              time: (0, Jz.c)((yO.endsAtMs - tO) / 6e4)
            }) : (0, qk.d)(yO.claimEndsAtMs, kO, tO)]
          })]
        }), (0, WO.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, WO.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, WO.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: kO("seasonPass:tier"),
              "aria-label": VO ? void 0 : `${kO("seasonPass:tier")} ${BO}`,
              children: !VO && BO
            }), (0, WO.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": VO ? void 0 : Math.round(DO),
              "aria-busy": VO,
              children: [(0, WO.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${DO}%`
                }
              }), (0, WO.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!VO && wO && kO("seasonPass:passComplete"), bO && kO("seasonPass:xpProgress", {
                  xp: QO,
                  xpForNextTier: hO
                })]
              })]
            }), bO && (0, WO.jsxs)(WO.Fragment, {
              children: [(0, WO.jsx)(YO.c, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, WO.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: BO + 1
              })]
            })]
          }), (0, WO.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [gO && !wO && UO && (0, WO.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, WO.jsx)(YO.c, {
                name: "angles-up"
              }), " ", kO("seasonPass:xpBoostActive", {
                multiplier: UO.multiplier,
                time: (0, Jz.c)(Math.ceil((UO.endsAtMs - tO) / 6e4))
              })]
            }), gO && !wO && !UO && (0, WO.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: kO("seasonPass:playToEarn")
            }), LO.type === vz.e.ANONYMOUS && (0, WO.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: kO("seasonPass:logInToKeep")
            })]
          })]
        }), (0, WO.jsx)(pz.e, {
          count: yO.claimable.length,
          claiming: EO
        })]
      })
    }
    var jz = EO(4849),
      sz = EO(4711),
      oz = EO(38304),
      iz = EO(38318),
      lz = EO(4038),
      Tz = EO(38316);

    function uz(OO) {
      let {
        view: yO
      } = OO;
      const {
        t: EO,
        selectedLanguage: LO
      } = (0, HO.B)(), {
        config: zO,
        state: nO
      } = yO, dO = zO.tierCount, BO = (0, fz.q)(yO) ? (0, cz.j)(zO, nO.xp, dO) : null, [QO, hO] = (0, kO.useState)(null), VO = (0, kO.useRef)(!0);
      if ((0, kO.useEffect)((() => (VO.current = !0, () => {
          VO.current = !1
        })), []), null === BO && null === QO) return null;
      return (0, WO.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, WO.jsx)(SL.g, {
          tooltipInner: (0, WO.jsx)("div", {
            className: "CircleInfoTooltip",
            children: EO(nO.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, WO.jsx)(IO.j, {
            loading: null !== QO,
            onClick: () => {
              null !== BO && null === QO && (async OO => {
                const yO = (0, cz.f)(zO, {
                  tier: dO,
                  track: nO.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, Tz.e)(EO, LO.code, yO, dO, OO)) return;
                hO(OO);
                const kO = await (0, Tz.f)(dO, OO);
                VO.current && hO(null), null !== kO && ME.k.showMessage({
                  translationKey: kO
                })
              })(BO)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${dO}:${BO}`
            },
            children: (0, WO.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [EO("seasonPass:unlockAll"), (0, WO.jsx)("span", {
                children: "\xb7"
              }), (0, WO.jsx)(lz.b, {
                amount: null !== BO && void 0 !== BO ? BO : QO
              })]
            })
          })
        })
      })
    }
    var qz = EO(38327),
      xz = EO(1777),
      Nz = EO(37736),
      Iz = EO(6668),
      Yz = EO(38330),
      Xz = EO(38339);

    function az(OO) {
      var yO, EO;
      let {
        view: LO,
        claimingKeys: nO,
        hyperWaitingCount: dO,
        onClaim: BO,
        hidden: QO = !1
      } = OO;
      const {
        t: hO
      } = (0, HO.B)(), VO = (0, kO.useRef)(null), tO = (0, kO.useRef)(null);
      (0, xz.b)(tO);
      const {
        config: gO,
        tier: wO,
        xpIntoTier: bO,
        xpForNextTier: DO,
        state: UO
      } = LO, RO = (0, zO.d)().userContext.getOwnedCosmeticPacks(), KO = (0, fz.q)(LO), cO = (0, iz.i)(UO.hasHyperRank, KO), FO = (0, kO.useRef)(!1);
      (0, kO.useLayoutEffect)((() => {
        LO.placeholder || (FO.current = !1)
      }), [LO.placeholder]);
      const fO = null !== (yO = null === (EO = LO.claimable[0]) || void 0 === EO ? void 0 : EO.tier) && void 0 !== yO ? yO : Math.min(wO + 1, gO.tierCount),
        {
          drawn: GO,
          allDrawn: ZO,
          show: vO,
          showAll: JO
        } = (0, Iz.f)(gO.tierCount, Cz, QO),
        pO = (0, kO.useRef)(null);
      (0, kO.useLayoutEffect)((() => {
        const OO = VO.current;
        if (!FO.current) {
          const yO = OO.querySelector(`[data-tier="${fO}"]`).getBoundingClientRect(),
            EO = OO.getBoundingClientRect();
          OO.scrollLeft += yO.left - EO.left - .3 * OO.clientWidth, OO.scrollTop += yO.top - EO.top - .3 * OO.clientHeight, pO.current = {
            left: OO.scrollLeft,
            top: OO.scrollTop
          }
        }
        ZO || vO((0, Iz.b)(OO, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [fO, LO.placeholder]), (0, kO.useLayoutEffect)((() => {
        if (ZO) return;
        const OO = VO.current;
        return (0, Iz.c)(OO, (() => {
          vO((0, Iz.b)(OO, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [ZO, vO]), (0, Nz.e)(VO, {
        onWheel: () => {
          FO.current = !0
        }
      });
      const mO = DO > 0 ? bO / DO : 1;
      return (0, WO.jsxs)("div", {
        className: vy()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !UO.hasHyperRank
        }),
        style: QO ? Yz.b : void 0,
        children: [(0, WO.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, WO.jsxs)("div", {
            className: vy()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !UO.hasHyperRank || cO
            }),
            ref: tO,
            children: [(0, WO.jsx)(sz.d, {
              track: "hyper",
              name: hO("seasonPass:hyperTrack"),
              locked: !UO.hasHyperRank
            }), (0, WO.jsx)(iz.e, {
              waitingCount: dO,
              hasHyperRank: UO.hasHyperRank,
              accruing: KO
            })]
          }), (0, WO.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, WO.jsx)(sz.d, {
              track: "free",
              name: hO("seasonPass:freeTrack")
            })
          })]
        }), (0, WO.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: VO,
          onPointerDown: () => {
            FO.current = !0
          },
          onScroll: OO => {
            const yO = pO.current,
              {
                scrollLeft: EO,
                scrollTop: kO
              } = OO.currentTarget;
            ZO || (null === yO || void 0 === yO ? void 0 : yO.left) === EO && yO.top === kO || JO()
          },
          children: (0, WO.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [gO.tiers.map((OO => {
              const yO = OO.tier,
                EO = function(OO, yO, EO) {
                  if (OO <= yO) return "reached";
                  return EO && OO === yO + 1 ? "earning" : "locked"
                }(yO, wO, KO),
                kO = "earning" === EO,
                zO = yO === gO.tierCount,
                dO = (0, Xz.e)(yO, wO, gO.tierCount, KO, mO);
              return (0, WO.jsx)(Pz, {
                tierRewards: OO,
                final: zO,
                drawTiles: zO || yO >= GO.from && yO <= GO.to,
                nodeState: EO,
                roadFillLeft: dO.left,
                roadFillRight: dO.right,
                progress: kO ? mO : 0,
                freeState: LO.tileState({
                  tier: yO,
                  track: "free"
                }),
                hyperState: LO.tileState({
                  tier: yO,
                  track: "hyper"
                }),
                freeClaiming: nO.has((0, fz.w)({
                  tier: yO,
                  track: "free"
                })),
                hyperClaiming: nO.has((0, fz.w)({
                  tier: yO,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, qk.j)(gO, {
                  tier: yO,
                  track: "free"
                }, RO),
                hyperOwnedSuperGems: (0, qk.j)(gO, {
                  tier: yO,
                  track: "hyper"
                }, RO),
                hasHyperRank: UO.hasHyperRank,
                onClaim: BO
              }, yO)
            })), !LO.placeholder && (0, WO.jsx)(uz, {
              view: LO
            })]
          })
        })]
      })
    }
    const Cz = 2;
    const Pz = (0, kO.memo)((function(OO) {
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
      return (0, WO.jsxs)("div", {
        className: vy()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: EO
        }),
        "data-tier": bO,
        children: [(0, WO.jsx)(Az, {
          tier: bO,
          track: "hyper",
          reward: kO ? yO.hyper : null,
          tileState: HO,
          claiming: hO,
          ownedSuperGems: tO,
          hyperMark: Wz(gO, HO),
          final: EO,
          onClaim: wO
        }), (0, WO.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, WO.jsx)(rz, {
            side: "left",
            fill: zO
          }), (0, WO.jsx)(rz, {
            side: "right",
            fill: nO
          }), (0, WO.jsx)(qz.e, {
            tier: bO,
            state: LO,
            progress: dO
          })]
        }), (0, WO.jsx)(Az, {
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

    function rz(OO) {
      let {
        side: yO,
        fill: EO
      } = OO;
      return (0, WO.jsx)("span", {
        className: vy()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === yO,
          SeasonPassTrackRoadRight: "right" === yO,
          SeasonPassTrackRoadFilled: EO >= 1
        }),
        children: EO > 0 && EO < 1 && (0, WO.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": EO
          }
        })
      })
    }

    function Wz(OO, yO) {
      return OO ? null : "claimed" === yO ? "bolt" : "padlock"
    }

    function Az(OO) {
      let {
        tier: yO,
        track: EO,
        reward: kO,
        tileState: LO,
        claiming: zO,
        ownedSuperGems: nO,
        hyperMark: dO,
        final: BO,
        onClaim: QO
      } = OO;
      const {
        t: hO
      } = (0, HO.B)();
      return kO ? (0, WO.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${EO}`,
        children: (0, WO.jsx)(jz.f, {
          reward: kO,
          tileState: LO,
          track: EO,
          size: "large",
          onClaim: () => {
            QO({
              tier: yO,
              track: EO
            })
          },
          claiming: zO,
          hyperMark: dO,
          ownedSuperGems: nO,
          onPreview: () => {
            (0, oz.k)(kO, {
              tier: yO,
              track: EO
            })
          },
          children: BO && (0, WO.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: hO("seasonPass:finalReward")
          })
        })
      }) : (0, WO.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${EO}`
      })
    }
    var ez = EO(4976),
      Sz = EO(38346),
      Mz = EO(38360);

    function On(OO) {
      let {
        show: yO
      } = OO;
      const {
        keys: EO,
        shownKey: kO
      } = (0, Yz.d)(yO);
      return (0, xO.o)(yO), (0, WO.jsx)(WO.Fragment, {
        children: EO.map((OO => (0, WO.jsx)(yn, {
          show: OO === kO
        }, OO)))
      })
    }

    function yn(OO) {
      let {
        show: yO
      } = OO;
      const {
        t: EO
      } = (0, HO.B)(), LO = (0, xk.i)();
      (0, kO.useEffect)((() => yO ? oz.e : void 0), [yO]);
      const [nO, dO] = (0, Fz.c)((OO => {
        (0, vO.reportAnalyticsClick)({
          id: "season_pass.open",
          value: OO
        })
      })), {
        userContext: BO
      } = (0, zO.d)(), QO = "loaded" === LO.status ? LO.view : "noSeason" === LO.status ? null : (0, Gz.d)(BO.getPlayerRanks().includes("hyper"));
      return (0, WO.jsxs)(NO.c, {
        className: "SeasonPassScreen",
        style: yO ? void 0 : Yz.b,
        bleed: !0,
        children: [null === QO && "loading" === LO.status && (0, WO.jsx)(XO.d, {}), null === QO && "error" === LO.status && (0, WO.jsx)(En, {}), "noSeason" === LO.status && (0, WO.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, WO.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, qk.g)(EO)
          })
        }), null !== QO && (0, WO.jsx)(Ln, {
          show: yO,
          view: QO,
          claimingKeys: "loaded" === LO.status ? LO.claimingKeys : kn,
          loadFailed: "error" === LO.status,
          tab: nO,
          onTabChange: dO
        })]
      })
    }

    function En() {
      const {
        t: OO
      } = (0, HO.B)();
      return (0, WO.jsx)(Mz.b, {
        message: OO("seasonPass:errorLoad"),
        onRetry: () => {
          xk.e.retry()
        }
      })
    }
    const kn = new Set;

    function Ln(OO) {
      let {
        show: yO,
        view: EO,
        claimingKeys: LO,
        loadFailed: zO,
        tab: nO,
        onTabChange: dO
      } = OO;
      const {
        t: BO
      } = (0, HO.B)(), QO = EO.config.gifting, hO = null !== QO && "gifting" === nO, VO = EO.config.tiers.filter((OO => "needsHyper" === EO.tileState({
        tier: OO.tier,
        track: "hyper"
      }))).length, tO = LO.size > 0, gO = (0, ez.A)(), wO = (0, kO.useRef)({
        view: EO,
        itemsEnabled: gO
      });
      wO.current = {
        view: EO,
        itemsEnabled: gO
      };
      const bO = (0, kO.useCallback)((OO => {
          const {
            view: yO,
            itemsEnabled: EO
          } = wO.current, kO = (0, cz.f)(yO.config, OO);
          null !== kO && (0, fz.t)(kO, yO, EO) ? (0, oz.k)(kO, OO) : function(OO) {
            xk.e.claim(OO).catch((OO => {
              console.error("Failed to claim season pass reward", OO)
            }))
          }(OO)
        }), []),
        {
          keys: DO,
          shownKey: UO
        } = (0, Yz.d)(!hO && !zO);
      return (0, WO.jsxs)("div", {
        className: vy()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: hO,
          SeasonPassScreenPlaceholder: EO.placeholder
        }),
        children: [(0, WO.jsx)(mz, {
          view: EO,
          claiming: tO
        }), yO && null !== QO && (0, WO.jsx)(pk.e, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: BO("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: BO("seasonPass:giftingTab")
          }],
          value: nO,
          ariaLabel: BO("seasonPass:title"),
          onChange: dO,
          swipeable: !0
        }), hO && (0, WO.jsx)(Sz.e, {
          seasonId: EO.state.seasonId,
          config: QO,
          accruing: (0, fz.q)(EO)
        }, EO.state.seasonId), !hO && zO && (0, WO.jsx)(En, {}), DO.map((OO => {
          const zO = !yO || OO !== UO;
          return (0, WO.jsxs)(kO.Fragment, {
            children: [(0, WO.jsx)(az, {
              view: EO,
              claimingKeys: LO,
              hyperWaitingCount: VO,
              onClaim: bO,
              hidden: zO
            }), (0, WO.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: zO ? Yz.b : void 0,
              children: [(0, WO.jsx)(pz.e, {
                count: EO.claimable.length,
                claiming: tO
              }), (0, WO.jsx)(iz.e, {
                waitingCount: VO,
                hasHyperRank: EO.state.hasHyperRank,
                accruing: (0, fz.q)(EO)
              })]
            })]
          }, OO)
        }))]
      })
    }
    var zn = EO(38104),
      nn = EO(4365),
      dn = EO(2391);

    function Bn() {
      return (0, WO.jsx)(nn.d, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }

    function Hn(OO) {
      let {
        wallet: yO,
        bar: EO,
        page: LO,
        tabs: nO
      } = OO;
      const {
        userContext: dO,
        isUserContextUpdating: BO
      } = (0, zO.d)(), HO = (0, kO.useRef)(null), QO = (0, kO.useRef)(null), hO = (0, kO.useRef)(null), VO = (0, kO.useRef)(null), [tO, gO] = (0, kO.useState)(0);
      return (0, kO.useLayoutEffect)((() => {
        const OO = HO.current,
          yO = () => {
            OO.style.minWidth = "";
            const yO = LO.firstElementChild,
              EO = LO.lastElementChild,
              kO = null !== yO && null !== EO ? EO.getBoundingClientRect().right - yO.getBoundingClientRect().left : 0;
            let zO = OO.getBoundingClientRect().width + Math.max(0, LO.getBoundingClientRect().width - kO),
              nO = 0,
              dO = 0;
            const BO = VO.current;
            let HO = {
              least: 0,
              full: 0
            };
            if (null !== BO) {
              BO.style.maxWidth = "5rem";
              const OO = BO.getBoundingClientRect().width;
              BO.style.maxWidth = "", HO = {
                least: OO,
                full: BO.getBoundingClientRect().width
              }
            }
            for (const OO of [QO.current, hO.current, BO]) {
              if (null !== OO) {
                let yO = OO.getBoundingClientRect().width;
                if (OO === BO && (yO = Math.max(HO.least, Math.min(HO.full, zO)), BO.style.maxWidth = `${yO}px`), zO -= yO, zO < -.5) break;
                nO += yO
              }
              dO++
            }
            OO.style.minWidth = `${nO}px`, gO(dO)
          };
        yO();
        const kO = new ResizeObserver(yO);
        for (const LO of [EO, nO, QO.current, hO.current, VO.current]) null !== LO && kO.observe(LO);
        return () => {
          kO.disconnect()
        }
      }), [yO, EO, LO, nO, BO]), (0, WO.jsxs)("div", {
        ref: HO,
        className: "MenuBarPlayer",
        children: [(0, WO.jsx)("div", {
          ref: hO,
          className: vy()("MenuBarPlayerPicture", {
            MenuBarPlayerPartHidden: tO < 2
          }),
          children: (0, WO.jsx)(Xk.d, {
            cosmetics: dO.getPlayerCosmetics()
          })
        }), !BO && (0, WO.jsx)("div", {
          ref: VO,
          className: vy()("MenuBarPlayerName", {
            MenuBarPlayerPartHidden: tO < 3
          }),
          children: (0, WO.jsx)(dn.b, {
            text: dO.getPlayerNameWithRanks()
          })
        }), yO && (0, WO.jsx)("div", {
          ref: QO,
          className: vy()("MenuBarPlayerWallet", {
            MenuBarPlayerPartHidden: tO < 1
          }),
          children: (0, WO.jsx)(Bn, {})
        })]
      })
    }
    var Qn = EO(3966),
      hn = EO(38366),
      Vn = EO(38368),
      tn = EO(5555),
      gn = EO(38374),
      wn = EO(1247);
    const bn = (0, kO.lazy)((() => Promise.all([EO.e(142), EO.e(251), EO.e(244)]).then((() => EO(41514))).then((OO => ({
      default: OO.CodeEditor
    })))));

    function Dn() {
      gO.c.openPage(DO.m.WORLD_CODE)
    }

    function Un() {
      null === gO.c.topDialog() ? gO.c.close() : gO.c.closePage(DO.m.WORLD_CODE)
    }
    const Rn = (0, kO.memo)((function(OO) {
        let {
          show: yO
        } = OO;
        const {
          gameState: EO
        } = (0, tO.r)(["gameState"]);
        return "inGame" === EO && (0, WO.jsx)(kO.Suspense, {
          fallback: null,
          children: (0, WO.jsx)(bn, {
            show: yO,
            onOpen: Dn,
            onClose: Un,
            isLobbyCode: !0
          })
        })
      })),
      Kn = (0, lk.b)() ? (0, kO.lazy)((() => Promise.all([EO.e(303), EO.e(334), EO.e(302), EO.e(314), EO.e(337), EO.e(335), EO.e(333)]).then((() => EO(43232))))) : null,
      cn = (0, kO.memo)((function() {
        const {
          t: OO
        } = (0, HO.B)(), {
          gameState: yO,
          crosshairGameView: EO,
          everythingMenuOverLoadingScreen: nO,
          worldPanelHud: dO
        } = (0, tO.r)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), QO = (0, gO.h)(), hO = (0, wn.b)(QO), VO = (0, wO.u)(hO), bO = (0, wO.m)(hO), UO = (0, wO.h)(QO), KO = "inGame" === yO, {
          userContext: cO
        } = (0, zO.d)(), FO = (0, Fy.usePurchasesAllowed)(), [fO, GO] = (0, kO.useState)(null), ZO = (0, kO.useRef)(null);
        (0, kO.useEffect)((() => {
          VO === DO.m.CUSTOMISATION && (0, vO.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, Qn.d)()
          })
        }), [VO]), (0, kO.useEffect)((() => {
          !UO && tO.e.get("everythingMenuOverLoadingScreen") && tO.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [UO]);
        const JO = VO === DO.m.SHOP,
          pO = (0, kO.useRef)(null),
          mO = (0, kO.useCallback)((() => null !== pO.current && (0, rL.d)(pO.current)), []);
        (0, kO.useEffect)((() => gO.c.registerStepBack(mO)), [mO]);
        const jO = UO && !EO && null === (0, wO.D)(QO),
          sO = !(0, BO.isMobileApp)() && (0, tn.m)() && (0, fk.h)(cO.getPlayerRanks()),
          oO = sO && jO && VO !== DO.m.COSMETIC_SHOP && VO !== DO.m.WORLD_CODE,
          iO = !KO,
          lO = jO && iO;
        let TO = iO || VO === DO.u ? "1" : "0.85";
        null !== dO && (TO = "0"), (0, kO.useLayoutEffect)((() => {
          if (lO) return tO.e.set({
            menuCoversPage: !0
          }), () => {
            tO.e.set({
              menuCoversPage: !1
            })
          }
        }), [lO]), (0, Vn.e)("EverythingMenuShown", jO), (0, Vn.e)("EverythingMenuCoversPage", lO);
        const uO = (0, kO.useRef)(null),
          qO = jO && KO;
        (0, hn.f)(uO, qO && bO, ".PauseMenuLeave", "leave"), (0, hn.f)(uO, qO, ".EverythingMenuBody", "menu");
        const NO = null !== VO && !JO,
          [YO, XO] = (0, kO.useState)(null),
          [aO, CO] = (0, kO.useState)(null),
          PO = (0, kO.useMemo)((() => ({
            page: YO,
            tabs: aO,
            body: pO
          })), [YO, aO]),
          [rO, AO] = (0, kO.useState)(null),
          [eO, SO] = (0, kO.useState)(0),
          MO = eO > 0,
          [Oy, yy] = (0, kO.useState)(0),
          Ey = Oy > 0,
          ky = (0, WO.jsx)("div", {
            className: vy()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== fO,
              EverythingMenuCloseButtonInBar: NO
            }),
            onClick: () => {
              gO.c.back()
            },
            children: (0, WO.jsx)(IO.h, {
              className: "EverythingMenuCloseButton",
              padBack: null === fO
            })
          });
        return (0, WO.jsx)(Kk.c, {
          showing: UO,
          globallyUniqueKey: uk.b,
          alwaysMountChildren: !0,
          keepsMovement: JO,
          doGameplayStartStopOnShow: KO && VO !== DO.m.WORLD_CODE,
          children: (0, WO.jsx)(Fk.b, {
            className: vy()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: nO,
              EverythingMenuWorldTouchControl: "touchControls" === dO
            }),
            show: jO,
            children: (0, WO.jsx)(ck.e, {
              close: () => {
                gO.c.back()
              },
              escDoesExit: VO !== DO.m.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== fO ? Zk.e : void 0,
              closeOnPressBackground: Zk.f,
              children: (0, WO.jsxs)("div", {
                className: vy()("EverythingMenu", {
                  EverythingMenuWithBar: NO && !Ey,
                  EverythingMenuWithAd: oO
                }),
                ref: uO,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": TO
                },
                children: [(null !== VO && !NO || bO && !KO) && null === fO && ky, null !== VO && null !== fO && (0, LO.createPortal)(ky, fO), (0, WO.jsx)("div", {
                  ref: pO,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: (0, WO.jsx)(xO.l.Provider, {
                    value: PO,
                    children: (0, WO.jsx)(xO.f.Provider, {
                      value: SO,
                      children: (0, WO.jsxs)(xO.e.Provider, {
                        value: yy,
                        children: [QO.some((OO => "pause" === OO.kind)) && (0, WO.jsx)(bL, {
                          show: bO
                        }), (0, WO.jsx)(Uk, {
                          show: VO === DO.m.SETTINGS
                        }), (0, WO.jsx)(Rk.e, {
                          show: VO === DO.m.CUSTOMISATION
                        }), (0, WO.jsx)(zn.d.Provider, {
                          value: GO,
                          children: (0, WO.jsx)(kO.Suspense, {
                            fallback: null,
                            children: (0, WO.jsx)(Gk.d, {
                              show: JO
                            })
                          })
                        }), (0, WO.jsx)(sk, {
                          show: VO === DO.m.LOBBY_LEADERBOARD
                        }), FO && (0, WO.jsx)(PL, {
                          show: VO === DO.m.COSMETIC_SHOP
                        }), !FO && (0, WO.jsx)(xL.b, {
                          show: VO === DO.m.COSMETIC_SHOP
                        }), (0, WO.jsx)(Rz, {
                          show: VO === DO.m.SOCIAL
                        }), (0, WO.jsx)(On, {
                          show: VO === DO.m.SEASON_PASS
                        }), (0, WO.jsx)(Rn, {
                          show: VO === DO.m.WORLD_CODE
                        }), Kn && VO === DO.u && (0, WO.jsx)(kO.Suspense, {
                          fallback: null,
                          children: (0, WO.jsx)(Kn, {})
                        })]
                      })
                    })
                  })
                }), NO && (0, WO.jsxs)("div", {
                  className: vy()("EverythingMenuBar", {
                    EverythingMenuBarWithPlayer: MO,
                    EverythingMenuBarCornerOnly: Ey
                  }),
                  ref: AO,
                  "data-taps-while-playing": "touchControls" === dO ? "" : void 0,
                  children: [(0, WO.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [MO && UO && null !== rO && null !== YO && null !== aO && (0, WO.jsx)(Hn, {
                      wallet: FO,
                      bar: rO,
                      page: YO,
                      tabs: aO
                    }), (0, WO.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: XO
                    })]
                  }), (0, WO.jsx)("div", {
                    className: "EverythingMenuBarTabs",
                    ref: CO
                  }), (0, WO.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!KO && (0, RO.isDiscordClient)() && (0, WO.jsx)(IO.N, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, Ny.p)()
                      },
                      children: OO("settingsMenu:exitGame")
                    }), !MO && UO && FO && (0, WO.jsx)(Bn, {}), null === fO && ky]
                  })]
                }), (0, WO.jsx)(kO.Suspense, {
                  fallback: null,
                  children: (0, WO.jsx)(gn.h, {})
                }), sO && (0, WO.jsx)(Fk.b, {
                  ref: ZO,
                  className: vy()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: JO
                  }),
                  show: oO,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, WO.jsx)(WL.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: ZO
                    },
                    showing: oO,
                    verticalAlign: "center",
                    horizontalAlign: JO ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  38158: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => gO,
      f: () => QO,
      h: () => hO,
      l: () => HO,
      p: () => wO,
      t: () => tO,
      u: () => VO,
      w: () => bO
    });
    var kO = EO(687),
      LO = EO(709),
      zO = EO(3080),
      nO = EO(38167),
      dO = EO(5993);
    const BO = 420,
      HO = 200,
      QO = .146,
      hO = 16;

    function VO(OO, yO) {
      const EO = (OO - 2 * hO) / dO.b,
        kO = Math.floor(Math.min(yO, BO, EO));
      return kO >= HO ? kO : 0
    }

    function tO(OO, yO) {
      const EO = OO.slice(-kO.c.length),
        LO = new Uint32Array(kO.c.length);
      for (let nO = 0; nO < kO.c.length; nO++) {
        var zO;
        const OO = null !== (zO = EO[nO]) && void 0 !== zO ? zO : null,
          kO = null === OO ? void 0 : yO(OO.name);
        void 0 !== kO && (LO[nO] = kO | DO(OO) << 16)
      }
      return LO
    }
    const gO = 15;

    function wO(OO) {
      return OO.some((OO => OO >>> 16 > 0))
    }

    function bO(OO) {
      return LO.q.some((yO => {
        var EO, kO;
        const LO = OO[yO],
          dO = void 0 === LO || null === (EO = (0, zO.j)(yO, LO)) || void 0 === EO ? void 0 : EO.attachments;
        return null !== (kO = null === dO || void 0 === dO ? void 0 : dO.some((OO => {
          var yO;
          return void 0 !== OO.animation || void 0 !== (0, nO.b)(null !== (yO = OO.texture) && void 0 !== yO ? yO : OO.modelGlb)
        }))) && void 0 !== kO && kO
      }))
    }

    function DO(OO) {
      var yO, EO;
      const kO = null === OO || void 0 === OO || null === (yO = OO.attributes) || void 0 === yO || null === (EO = yO.customAttributes) || void 0 === EO ? void 0 : EO.enchantmentTier,
        LO = "string" === typeof kO ? /^Tier ([1-5])$/.exec(kO) : null;
      return null === LO ? 0 : Number(LO[1])
    }
  },
  11572: (OO, yO, EO) => {
    function kO(OO) {
      return !(!OO.lobbyLeaderboardInfo && !OO.lobbyManage)
    }
    EO.d(yO, {
      e: () => kO
    })
  },
  38175: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO
    });
    var kO = EO(699),
      LO = EO(2498),
      zO = EO(4082),
      nO = EO(4023);

    function dO() {
      const {
        requestedGameNameWithVariation: OO,
        gameNameWithVariation: yO,
        lobbyName: EO
      } = (0, LO.k)("connectedGame"), dO = (0, nO.e)(OO, EO, !1), BO = (0, zO.k)("customVariationTitle") || (0, kO.n)(yO || OO || "");
      return null !== dO && BO ? `${dO} ${BO}` : dO
    }
  },
  38368: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO
    });
    var kO = EO(58);

    function LO(OO, yO) {
      (0, kO.useLayoutEffect)((() => {
        if (!yO) return;
        const EO = document.documentElement.classList;
        return EO.add(OO), () => {
          EO.remove(OO)
        }
      }), [OO, yO])
    }
  },
  38167: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO
    });
    var kO = EO(118);
    const LO = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function zO(OO) {
      return (0, kO.e)(LO, OO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);