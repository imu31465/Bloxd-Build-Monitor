export const id = 201;
export const ids = [201];
export const modules = {
  37995: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      EverythingMenu: () => Gq
    });
    var lY = bY(64),
      HY = bY(84),
      vY = bY(1440),
      qY = bY(1231),
      BY = bY(4158),
      VY = bY(105),
      yY = bY(1517),
      pY = bY(2547),
      ZY = bY(6617),
      fY = bY(1850),
      CY = bY(16),
      oY = bY(1393),
      FY = bY(1406),
      xY = bY(1897),
      KY = bY(438),
      eY = bY(739),
      DY = bY(802),
      GY = bY(38006),
      AY = bY(2494),
      LY = bY(4895),
      mY = bY(1843),
      PY = bY(37999),
      rY = bY(898),
      jY = bY(1932);
    const cY = /party\s*voice/i;
    let hY = !1;

    function wY(YY) {
      return Object.keys(YY).some((YY => YY.startsWith("__reactFiber$")))
    }
    const dY = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function gY(YY) {
      var QY;
      return (null !== (QY = YY.textContent) && void 0 !== QY ? QY : "").replace(/\s+/g, " ").trim()
    }

    function zY(YY) {
      for (const QY of function(YY) {
          const QY = new Set;
          for (const bY of YY.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) QY.add(bY);
          for (const bY of [YY, ...YY.querySelectorAll(dY)])
            for (const YY of bY.children) QY.add(YY);
          return [...QY]
        }(YY))
        if (!wY(QY) || !QY.matches(dY) && cY.test(gY(QY))) return QY;
      return null
    }

    function iY(YY) {
      return YY.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const uY = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function OY(YY) {
      const QY = document.createTreeWalker(YY, NodeFilter.SHOW_TEXT, {
        acceptNode: YY => {
          var QY, bY;
          return uY.has(null !== (QY = null === (bY = YY.parentElement) || void 0 === bY ? void 0 : bY.tagName.toUpperCase()) && void 0 !== QY ? QY : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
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

    function WY(YY, QY) {
      const bY = iY(QY).slice(0, 40) || "blank";
      return `${(iY(YY.toLowerCase())||"none").slice(0,Math.max(23,rY.bb-1-bY.length))}:${bY}`.slice(0, rY.bb)
    }
    var tY = bY(38008),
      EY = bY(38036),
      UY = bY(38038),
      NY = bY(1900),
      IY = bY(1813),
      sY = bY(1914),
      nY = bY(2213),
      MY = bY(9493),
      aY = bY(38071),
      XY = bY(4369),
      TY = bY(1418);

    function RY(YY) {
      let {
        setApplySettingsCallback: QY
      } = YY;
      const {
        clientEscMenuOptions: bY
      } = (0, CY.o)(["clientEscMenuOptions"]), [HY, vY] = (0, lY.useState)(!1), [qY, BY] = (0, lY.useState)(!1), [VY, yY] = (0, lY.useState)(6400), [pY, ZY] = (0, lY.useState)(3600), [fY, oY] = (0, lY.useState)(!1), [FY, xY] = (0, lY.useState)(!1);

      function KY(YY) {
        const QY = "screenshot" === YY ? BY : vY;
        QY(!0);
        const bY = fY ? "normals" : FY ? "depth" : null;
        aY.devTools.downloadScene(YY, {
          width: VY,
          height: pY,
          colouring: bY
        }).catch((YY => {
          console.error("Couldn't download the scene", YY)
        })).finally((() => {
          QY(!1)
        }))
      }
      return (0, TY.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, TY.jsxs)("div", {
          className: "SettingBox",
          children: [(0, TY.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, TY.jsx)(NY.e, {
            onClick: XY.f,
            children: "Open Console"
          })]
        }), (0, TY.jsx)(MY.c, {
          label: "Disable Ambient Occlusion",
          checked: bY.disableAmbientOcclusion,
          onClick: YY => {
            CY.d.setClientEscMenuOptions({
              disableAmbientOcclusion: YY
            }), QY(MY.o)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), aY.devTools.supports("ambientLight") && (0, TY.jsx)(MY.k, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: bY.ambientLightIntensity,
          onChange: YY => {
            aY.devTools.setAmbientLightIntensity(YY).then((() => {
              CY.d.setClientEscMenuOptions({
                ambientLightIntensity: YY
              })
            })).catch((YY => {
              console.error("Couldn't set the ambient light", YY)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), aY.devTools.supports("weaponRaycasts") && (0, TY.jsx)(MY.c, {
          label: "Show Weapon Raycasts",
          checked: bY.showWeaponRaycasts,
          onClick: YY => {
            CY.d.setClientEscMenuOptions({
              showWeaponRaycasts: YY
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, TY.jsx)(MY.c, {
          label: "Hide Nametags",
          checked: bY.hideNametags,
          onClick: YY => {
            CY.d.setClientEscMenuOptions({
              hideNametags: YY
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), aY.devTools.supports("sceneDownload") && (0, TY.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, TY.jsx)(MY.c, {
            label: "Apply normal-based coloring",
            checked: fY,
            onClick: YY => {
              oY(YY), YY && xY(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, TY.jsx)(MY.c, {
            label: "Apply depth-based coloring",
            checked: FY,
            onClick: YY => {
              xY(YY), YY && oY(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, TY.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, TY.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, TY.jsx)(nY.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (YY, QY) => {
                const bY = parseInt(YY) || 6400;
                yY(bY)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: VY.toString()
            }), (0, TY.jsx)("span", {
              children: "X"
            }), (0, TY.jsx)(nY.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (YY, QY) => {
                const bY = parseInt(YY) || 3600;
                ZY(bY)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: pY.toString()
            }), (0, TY.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, TY.jsxs)(NY.e, {
                onClick: () => {
                  KY("screenshot")
                },
                disabled: qY,
                children: [qY && (0, TY.jsx)(sY.d, {}), "Download Screenshot"]
              }), (0, TY.jsxs)(NY.e, {
                onClick: () => {
                  KY("glb")
                },
                disabled: HY,
                children: [HY && (0, TY.jsx)(sY.d, {}), "Download GLB"]
              })]
            })]
          }), (0, TY.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    bY(38079);
    var SY = bY(3865),
      JY = bY(5443),
      kY = bY(1447),
      YQ = bY(6931),
      QQ = bY(38081),
      bQ = bY(4695),
      lQ = bY(4707),
      HQ = bY(1968),
      vQ = bY(1577),
      qQ = bY(765),
      BQ = bY(2700),
      VQ = bY(2825),
      yQ = bY(1956),
      pQ = bY(446),
      ZQ = bY(700),
      fQ = bY(4079),
      CQ = bY(2651),
      oQ = bY(6450),
      FQ = bY(38086),
      xQ = bY(38092),
      KQ = bY(6325),
      eQ = bY(4701),
      DQ = bY(38097),
      GQ = bY(3059),
      AQ = bY(4515),
      LQ = bY(2623),
      mQ = bY(38113),
      PQ = bY(38119),
      rQ = bY(1391),
      jQ = bY.n(rQ),
      cQ = bY(1587),
      hQ = bY(1544),
      wQ = bY(38123),
      dQ = bY(5367),
      gQ = bY(4497),
      zQ = bY(4115);

    function iQ() {
      const {
        t: YY
      } = (0, yY.B)(), {
        data: QY,
        failed: bY
      } = (0, gQ.j)(dQ.f, !0);
      return 0 === (null === QY || void 0 === QY ? void 0 : QY.length) || null === QY && !bY ? null : (0, TY.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, TY.jsx)("div", {
          className: "AccountSettingsLabel",
          children: YY("paymentHistory:title")
        }), null === QY && bY && (0, TY.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: YY("paymentHistory:loadFailed")
        }), null !== QY && (0, TY.jsx)("ul", {
          className: "PaymentHistoryList",
          children: QY.map((QY => (0, TY.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, TY.jsx)(zQ.c, {
              entry: QY
            }), (0, TY.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, TY.jsx)("div", {
                children: (0, zQ.j)(YY, QY)
              }), (0, TY.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(QY.at).toLocaleDateString(), "number" === typeof QY.orderId && ` \xb7 ${YY("paymentHistory:order",{orderId:QY.orderId})}`]
              })]
            })]
          }, (0, dQ.d)(QY))))
        })]
      })
    }
    var uQ = bY(5039),
      OQ = bY(1555),
      WQ = bY(1776),
      tQ = bY(1180),
      EQ = bY(1521),
      UQ = bY(1760),
      NQ = bY(2860),
      IQ = bY(38105),
      sQ = bY(38129),
      nQ = bY(6963);

    function MQ() {
      const {
        userContext: YY,
        isUserContextUpdating: QY
      } = (0, vY.c)(), {
        t: bY
      } = (0, yY.B)(), [HY, qY] = (0, lY.useState)(!1), [BY, pY] = (0, lY.useState)(null), [ZY, fY] = (0, lY.useState)(null), oY = (0, NQ.e)(), FY = QY || HY, xY = HY || QY && (null === ZY || void 0 === ZY ? void 0 : ZY.account) === YY.whamm;
      return (0, TY.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, TY.jsxs)(NY.R, {
          onClick: async function() {
            if (!HY) {
              qY(!0);
              try {
                const QY = await async function() {
                  const [QY, lY] = await Promise.all([(0, IQ.c)(), XQ(YY)]);
                  if (!oY.current) return OQ.d.ok();
                  const HY = (0, vQ.b)(YY.getPlayerName(), !VY.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await WQ.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: HY
                        }
                      },
                      subtitle: (0, TY.jsx)(sQ.i, {
                        warning: aQ(YY.hasLogin(), lY),
                        subscriptions: QY
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: lY ? bY("auth:deleteAccountTypedConfirm", {
                        playerName: HY
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return OQ.d.ok();
                  const vY = await (0, kY.postJsonWithMetricsCookiesAndJsonResponse)(`${EQ.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: CY.d.get("gameState")
                  }, {
                    retries: 3
                  }, YY.getMetricsCookies());
                  if (vY.error) return OQ.d.error(vY.error);
                  const {
                    deletion: qY
                  } = vY;
                  return await WQ.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, TY.jsx)(sQ.e, {
                      deletion: qY
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, DY.isDiscordClient)() && (0, UQ.q)("User deleted their account"), nQ.d.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), fY({
                    account: YY.whamm
                  }), (0, YQ.f)(YY.whamm, {
                    keepStoredGuest: !0
                  }), OQ.d.ok()
                }(), lY = QY.isError() ? QY.asError().message : null;
                pY(lY)
              } catch (QY) {
                console.error("Failed to delete account:", QY), pY(bY("auth:genericDeleteAccountError"))
              }
              qY(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: FY,
          children: [xY && (0, TY.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, TY.jsx)(sY.d, {})
          }), bY("auth:deleteAccount")]
        }), BY && (0, TY.jsx)("div", {
          className: "DeleteAccountError",
          children: BY
        })]
      })
    }

    function aQ(YY, QY) {
      return (0, DY.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : YY ? "auth:deleteAccountLossWarning" : QY ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function XQ(YY) {
      try {
        const {
          accountCreatedAt: QY
        } = await (0, tQ.h)(yQ.c.getPlayerProfile(YY, {
          lowerCaseName: YY.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== QY && Date.now() - QY >= 7 * pQ.i
      } catch (QY) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", QY), !0
      }
    }
    bY(38134);
    var TQ = bY(5133),
      RQ = bY(6284),
      SQ = bY(6281);

    function JQ() {
      const {
        t: YY
      } = (0, yY.B)(), {
        data: QY,
        failed: bY
      } = (0, gQ.j)(TQ.e, !0), lY = null === QY ? null : (0, TQ.f)(QY);
      return (0, TY.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, TY.jsx)("div", {
          className: "AccountSettingsLabel",
          children: YY("settingsMenu:blockedAndIgnoredPlayers")
        }), null === lY && !bY && (0, TY.jsx)(sY.d, {}), null === lY && bY && (0, TY.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [YY("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, TY.jsx)(NY.e, {
            className: "SmallTextLight",
            onClick: () => {
              TQ.e.refresh()
            },
            children: YY("general:tryAgain")
          })]
        }), 0 === (null === lY || void 0 === lY ? void 0 : lY.length) && (0, TY.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: YY("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== lY && lY.length > 0 && (0, TY.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: lY.map((QY => {
            let {
              name: bY,
              exclusion: lY
            } = QY;
            const HY = SQ.i[lY];
            return (0, TY.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, TY.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: bY
              }), (0, TY.jsx)(NY.g, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, RQ.g)(HY, bY, {
                    chatMessage: null
                  })
                },
                children: YY(SQ.j[HY].text)
              })]
            }, bY)
          }))
        })]
      })
    }
    const kQ = (0, lY.memo)((function(YY) {
      var QY, bY;
      let {
        inGame: HY
      } = YY;
      const {
        t: qY,
        selectedLanguage: BY
      } = (0, yY.B)(), {
        hideSocialLocationFrom: pY
      } = (0, CY.o)(["hideSocialLocationFrom"]), ZY = (0, LQ.usePurchasesAllowed)(), fY = (0, uQ.i)();
      (0, eQ.j)();
      const FY = (0, SY.c)(),
        {
          userContext: xY,
          isUserContextUpdating: KY
        } = (0, vY.c)(),
        [eY, GY] = (0, lY.useState)(null !== (QY = xY.getPlayerName()) && void 0 !== QY ? QY : ""),
        [AY, LY] = (0, lY.useState)(null),
        mY = (0, pQ.nc)((0, yY.p)(BY.code, "general:timeLeft"), xY.superRankInfo),
        PY = null === (bY = (0, mQ.e)(!0)) || void 0 === bY ? void 0 : bY.text,
        rY = Date.now(),
        cY = (0, CQ.j)(rY),
        hY = (0, fQ.v)(rY),
        wY = (0, CQ.g)(rY),
        dY = (0, fQ.n)(cY.id),
        {
          purchasing: gY,
          error: zY,
          purchase: iY
        } = (0, bQ.d)(lQ.c),
        uY = wY && (0, TY.jsxs)(NY.n, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, AQ.d)({
              productId: hY.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, TY.jsx)(fQ.k, {}), qY(dY.giftKey)]
        }),
        OY = (0, fQ.l)(xY.getPlayerRanks(), rY),
        WY = (0, fQ.r)(xY.superRankInfo, rY),
        tY = (0, xQ.e)(),
        EY = (0, KQ.e)(null !== WY && void 0 !== WY ? WY : rY, "superRankEnds:settingsLine"),
        UY = cY.id !== ZQ.r.id || (0, pQ.Hc)(xY.superRankInfo),
        aY = UY && !OY && (0, pQ.Hc)(xY.superRankInfo) ? xY.superRankInfo : null,
        XY = mY ? qY("general:timeLeft", {
          time: mY
        }) : !(UY && ZY) && PY,
        [RY, rQ] = (0, lY.useState)(!1),
        [dQ, gQ] = (0, lY.useState)(!1),
        zQ = (0, lY.useRef)(null),
        OQ = (0, lY.useRef)(null);
      (0, JY.c)(OQ, HY);
      const WQ = (0, BQ.c)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        tQ = xY !== kY.NULL_USER_CONTEXT && !xY.isLoggedIn(),
        EQ = tQ && 0 !== (null === WQ || void 0 === WQ ? void 0 : WQ.length),
        UQ = tQ && !xY.hasLogin(),
        [NQ, IQ] = (0, lY.useState)([]),
        [sQ, nQ] = (0, lY.useState)(!1),
        aQ = xY.playerHasRank("youtuber"),
        XQ = (0, lY.useCallback)((() => yQ.c.getPlayerProfile(xY, {
          lowerCaseName: xY.getPlayerName().toLowerCase()
        }).then((YY => {
          IQ(YY.socialLinks)
        })).catch((YY => {
          console.error("Failed to refresh social links", YY)
        }))), [xY]);

      function TQ(YY) {
        YY !== eY && ((0, vQ.r)(YY) ? (YY = (0, vQ.v)(YY), LY(qY("homePage:nameCharacters"))) : LY(null), zQ.current && (zQ.current.value = YY), GY(YY))
      }
      return (0, lY.useEffect)((() => {
        const YY = setInterval(FY, 1e3);
        return () => {
          clearInterval(YY)
        }
      }), [FY]), (0, lY.useEffect)((() => {
        var YY;
        GY(null !== (YY = xY.getPlayerName()) && void 0 !== YY ? YY : "")
      }), [xY]), (0, lY.useEffect)((() => {
        if (!aQ || KY) return;
        let YY = !1;
        return nQ(!0), IQ([]), yQ.c.getPlayerProfile(xY, {
          lowerCaseName: xY.getPlayerName().toLowerCase()
        }).then((QY => {
          YY || IQ(QY.socialLinks)
        })).catch((YY => {
          console.error("Failed to load social links", YY)
        })).finally((() => {
          YY || nQ(!1)
        })), () => {
          YY = !0
        }
      }), [aQ, KY, xY]), (0, TY.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [HY && (0, TY.jsx)(cQ.c, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: qY("settingsMenu:accountSettingsInGameWarning")
        }), (0, TY.jsxs)("div", {
          ref: OQ,
          className: jQ()("AccountSettingsLockable", {
            AccountSettingsLocked: HY
          }),
          "data-pad-ignore": HY || void 0,
          children: [(0, TY.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, TY.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [qY("homePage:discordNamePopupTitle"), (0, TY.jsxs)(HQ.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, qQ.g)({
                  name: xY.getPlayerName()
                }),
                onClick: () => {
                  oY.c.close()
                },
                children: [(0, TY.jsx)(IY.e, {
                  name: "arrow-up-right-from-square"
                }), " ", qY("profileCard:viewProfile")]
              })]
            }), (0, TY.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, TY.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [VY.featureFlags.canChangeName && (0, TY.jsx)(nY.b, {
                  className: "EnterName",
                  placeholderText: qY("homePage:enterName"),
                  maxLength: vQ.j,
                  defaultValue: eY,
                  onValueChange: YY => {
                    TQ(YY)
                  },
                  forcedText: RY || !VY.featureFlags.canChangeName ? eY : null,
                  blurOnEnter: !0,
                  domRef: zQ
                }), (0, TY.jsx)(NY.e, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    TQ((0, vQ.f)())
                  },
                  children: (0, TY.jsx)(IY.e, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !VY.featureFlags.canChangeName && (0, TY.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, vQ.b)(eY, !VY.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, TY.jsx)(NY.e, {
                className: "ChooseNameButton",
                disabled: RY || eY === xY.getPlayerName(),
                onClick: () => {
                  eY.length < vQ.n ? LY(qY("homePage:changeNameMinLengthError", {
                    length: vQ.n
                  })) : eY.length > vQ.j ? LY(qY("homePage:changeNameMaxLengthError", {
                    length: vQ.j
                  })) : (rQ(!0), LY(null), (0, QQ.g)(xY, eY).then((YY => {
                    rQ(!1), "taken" === YY.outcome ? LY(qY("homePage:nameTaken")) : "refused" === YY.outcome ? LY(YY.message) : "failed" === YY.outcome && LY(qY((0, QQ.f)(YY.failure)))
                  })))
                },
                children: qY("general:choose")
              })]
            }), AY && (0, TY.jsx)("div", {
              className: "ChooseAccNameError",
              children: AY
            })]
          }), (0, TY.jsx)(MY.c, {
            label: (() => {
              if ((0, hQ.k)(pY)) {
                const YY = (0, yY.p)(BY.code, "general:timeLeft"),
                  QY = (0, pQ.bb)(YY, Date.now(), pY + hQ.h);
                return `${qY("settingsMenu:hideSocialLocation")} (${qY("general:timeLeft",{time:QY})})`
              }
              return qY("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const YY = !(0, hQ.k)(pY);
              (0, jY.reportAnalyticsClick)({
                id: "social.hide_location",
                value: YY ? "on" : "off"
              }), gQ(!0), yQ.c.setHideSocialLocation(xY, YY).then((() => {
                CY.d.set({
                  hideSocialLocationFrom: YY ? Date.now() : null
                })
              })).finally((() => {
                gQ(!1)
              }))
            },
            checked: (0, hQ.k)(pY),
            disabled: dQ
          }), aQ && (0, TY.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, TY.jsx)("div", {
              className: "AccountSettingsLabel",
              children: qY("settingsMenu:socialLinks")
            }), sQ && (0, TY.jsx)(sY.d, {}), !sQ && (0, TY.jsx)(wQ.e, {
              socialLinks: NQ,
              editable: !0,
              userContext: xY,
              onLinksUpdated: XQ
            })]
          }), (0, TY.jsxs)("div", {
            className: "SettingBox",
            children: [(0, TY.jsx)("div", {
              className: "AccountSettingsLabel",
              children: qY(EQ ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, TY.jsx)(VQ.c, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), VY.featureFlags.useLogin && (null !== xY.loggedInInfo || xY.isLoggedIn()) && (0, TY.jsxs)(TY.Fragment, {
              children: [(0, TY.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, TY.jsxs)(NY.R, {
                onClick: () => {
                  (0, YQ.f)(xY.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: xY.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, TY.jsx)(IY.e, {
                  name: "right-from-bracket"
                }), qY("auth:signOut")]
              })]
            })]
          }), null !== aY && (0, TY.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, TY.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, TY.jsx)(fQ.g, {
                tierId: aY.tier
              })
            }), (0, TY.jsx)(DQ.e, {})]
          }), !OY && ZY && (0, TY.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, TY.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, TY.jsx)(fQ.g, {
                tierId: cY.id
              })
            }), null !== WY && (0, TY.jsx)(oQ.b, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: WY,
              timeLeft: tY ? EY : void 0
            }), (0, TY.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, TY.jsxs)(NY.n, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, GQ.o)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, TY.jsx)(fQ.k, {}), qY(null !== WY ? "store:upgradeToHyperRank" : dY.getKey)]
              }), null !== WY && (0, TY.jsx)(FQ.c, {
                className: "AccountSettingsHyperRankProlong"
              }), uY]
            }), (0, TY.jsx)(uQ.d, {
              ...fY
            })]
          }), OY && (0, TY.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, TY.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, TY.jsx)(fQ.g, {
                tierId: cY.id
              }), XY && (0, TY.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", XY, ")"]
              })]
            }), UY && (0, TY.jsx)(DQ.e, {}), ZY && wY && (0, TY.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, pQ.Hc)(xY.superRankInfo) && (0, TY.jsx)(PQ.d, {
                subscribable: cY.id === ZQ.g.id,
                days: hY.product.days,
                price: hY.price,
                buying: gY,
                onBuyDays: () => {
                  iY(hY.id, "accountSettings")
                }
              }), uY]
            }), zY && (0, TY.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: qY(zY)
            }), (0, TY.jsx)(uQ.d, {
              ...fY
            })]
          }), (0, TY.jsx)(iQ, {}), VY.featureFlags.useSocialFeatures && (0, TY.jsx)(JQ, {}), (0, TY.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, TY.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, TY.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: qY(Yb(UQ, EQ))
              }), (0, DY.isDiscordClient)() && (0, TY.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: qY("auth:discordActivityKickWarning")
              }), (0, TY.jsx)(MQ, {})]
            }), (0, TY.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: qY(UQ ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function Yb(YY, QY) {
      return YY ? QY ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    bY(38138);
    var Qb = bY(38144),
      bb = bY(5223),
      lb = bY(1561),
      Hb = bY(1882),
      vb = bY(38155),
      qb = bY(38169);
    const Bb = [.8, .9, 1, 1.1, 1.25],
      Vb = (0, lY.memo)((function(YY) {
        let {
          inGame: QY
        } = YY;
        const {
          t: bY,
          selectedLanguage: lY
        } = (0, yY.B)(), {
          clientEscMenuOptions: HY,
          showDebugOverlay: vY,
          isTouchScreen: qY
        } = (0, CY.o)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), pY = (0, BY.k)("hideCoordinates");
        let ZY = "settingsMenu:showCoordinates",
          fY = "settingsMenu:showChunkCoordinates";

        function oY(YY) {
          const QY = new Intl.DisplayNames([YY], {
            type: "language"
          }).of(YY);
          return QY.charAt(0).toUpperCase() + QY.slice(1)
        }
        return pY && (ZY = "settingsMenu:showCoordinatesHidden", fY = "settingsMenu:showChunkCoordinatesHidden"), (0, TY.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [QY && VY.featureFlags.canUseInviteLinks && (0, TY.jsxs)("div", {
            className: "SettingBox",
            children: [(0, TY.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: bY("settingsMenu:inviteLink")
            }), (0, TY.jsx)(Qb.h, {})]
          }), (0, TY.jsxs)("div", {
            className: "SettingBox",
            children: [(0, TY.jsx)("div", {
              className: "SliderText SettingsMenuLanguageLabel",
              children: bY("settingsMenu:language")
            }), (0, TY.jsx)(bb.d, {
              options: Object.entries(yY.i).map((YY => {
                let [QY, bY] = YY;
                return {
                  label: (0, TY.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, TY.jsx)("img", {
                      src: bY.flagImg,
                      alt: "flag"
                    }), (0, TY.jsxs)("span", {
                      children: [oY(QY), " ", (0, TY.jsxs)("span", {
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
                lb.g.get().setCurrentLanguage(YY.value)
              }
            })]
          }), (0, TY.jsx)(MY.g, {
            label: bY("settingsMenu:uiSize"),
            options: Bb.map((YY => ({
              value: String(YY),
              label: `${Math.round(100*YY)}%`
            }))),
            value: String(HY.uiSize),
            onChange: YY => {
              CY.d.setClientEscMenuOptions({
                uiSize: Number(YY)
              })
            },
            circleInfoText: bY("settingsMenu:uiSizeInfo")
          }), QY && qY && (0, qb.e)() && (0, TY.jsx)(vb.b, {}), !(0, VY.isMobileApp)() && (0, Hb.i)() && VY.featureFlags.useForceRotateForceFullscreenOverlay && (0, TY.jsx)(MY.c, {
            label: bY("settingsMenu:disableFullscreenMode"),
            checked: HY.disableFullscreen,
            onClick: YY => {
              CY.d.setClientEscMenuOptions({
                disableFullscreen: YY
              })
            }
          }), (0, TY.jsxs)("div", {
            className: "SettingBoxGroup",
            children: [(0, TY.jsx)(MY.c, {
              label: bY(ZY),
              checked: HY.showCoordinates,
              onClick: YY => {
                CY.d.setClientEscMenuOptions({
                  showCoordinates: YY
                })
              },
              disabled: pY
            }), (0, TY.jsx)(MY.c, {
              label: bY(fY),
              checked: HY.showChunkCoordinates,
              onClick: YY => {
                CY.d.setClientEscMenuOptions({
                  showChunkCoordinates: YY
                })
              },
              disabled: pY
            }), (0, TY.jsx)(MY.c, {
              label: bY("settingsMenu:showFps"),
              checked: HY.showFPS,
              onClick: YY => {
                CY.d.setClientEscMenuOptions({
                  showFPS: YY
                })
              }
            }), (0, UQ.x)() && (0, TY.jsx)(MY.c, {
              label: bY("settingsMenu:showChat"),
              checked: HY.showChat,
              onClick: YY => {
                CY.d.setClientEscMenuOptions({
                  showChat: YY
                })
              }
            }), (0, TY.jsx)(MY.c, {
              label: bY("settingsMenu:showDebugOverlay"),
              checked: vY,
              onClick: YY => {
                CY.d.set({
                  showDebugOverlay: YY
                })
              }
            }), (0, TY.jsx)(MY.c, {
              label: bY("settingsMenu:showNewItemIndicator"),
              checked: HY.showNewItemIndicator,
              onClick: YY => {
                CY.d.setClientEscMenuOptions({
                  showNewItemIndicator: YY
                })
              }
            }), (0, TY.jsx)(MY.c, {
              label: bY("settingsMenu:showTeamSymbols"),
              checked: HY.showTeamSymbols,
              onClick: YY => {
                CY.d.setClientEscMenuOptions({
                  showTeamSymbols: YY
                })
              },
              circleInfoText: bY("settingsMenu:showTeamSymbolsInfo")
            })]
          })]
        })
      }));

    function yb(YY) {
      return `${Math.round(100*YY)}%`
    }
    const pb = (0, lY.memo)((function() {
      const {
        t: YY
      } = (0, yY.B)(), {
        soundVolume: QY,
        musicVolume: bY,
        clientEscMenuOptions: lY
      } = (0, CY.o)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, TY.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, TY.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, TY.jsx)(MY.k, {
            name: YY("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: bY,
            onChange: YY => {
              CY.d.set({
                musicVolume: Math.round(100 * YY) / 100
              })
            },
            format: yb
          }), (0, TY.jsx)(MY.k, {
            name: YY("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: QY,
            onChange: YY => {
              CY.d.set({
                soundVolume: Math.round(100 * YY) / 100
              })
            },
            format: yb
          })]
        }), (0, TY.jsx)(MY.c, {
          label: YY("settingsMenu:showSoundDirections"),
          checked: lY.showSoundDirections,
          onClick: YY => {
            CY.d.setClientEscMenuOptions({
              showSoundDirections: YY
            })
          },
          circleInfoText: YY("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var Zb = bY(1141),
      fb = bY(38175),
      Cb = bY(4414),
      ob = bY(38177),
      Fb = bY(3025);
    const xb = {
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
      Kb = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function eb(YY) {
      let {
        setting: QY,
        value: bY
      } = YY;
      const {
        t: HY
      } = (0, yY.B)(), vY = (0, NQ.e)(), [qY, BY] = (0, lY.useState)(null), [VY, pY] = (0, lY.useState)(!1), [ZY, fY] = (0, lY.useState)(null);
      return (0, lY.useEffect)((() => {
        "remindersOn" === QY && (0, Fb.d)().then((YY => {
          vY.current && fY((() => YY))
        }), (YY => {
          console.error("Couldn't tell whether this device can take push notifications:", YY)
        }))
      }), [QY, vY]), (0, TY.jsx)(MY.c, {
        className: jQ()({
          DailyDropSettingFailed: VY
        }),
        label: HY(Kb[QY].label),
        checked: null !== qY && void 0 !== qY ? qY : bY,
        note: VY ? HY("dailyDrop:settingFailed") : void 0,
        onClick: YY => {
          null === qY && (BY(YY), pY(!1), YY && null !== ZY && ZY().catch((YY => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", YY)
          })), (0, Cb.s)("daily_drop.setting", `${Kb[QY].reportAs}_${YY?"on":"off"}`), "remindersOn" === QY && (0, ob.h)(), (0, Cb.w)("hidden" === QY ? {
            hidden: YY
          } : {
            remindersOn: YY
          }).catch((YY => {
            console.error(`Failed to save the Lucky Skin Block's ${QY} setting:`, YY), vY.current && pY(!0)
          })).finally((() => {
            vY.current && BY(null)
          })))
        }
      })
    }
    const Db = (0, lY.memo)((function() {
      const {
        t: YY
      } = (0, yY.B)(), {
        clientEscMenuOptions: QY
      } = (0, CY.o)(["clientEscMenuOptions"]), {
        userContext: bY
      } = (0, vY.c)(), lY = bY.dailyDrop;
      return (0, TY.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [VY.featureFlags.useSocialFeatures && (0, TY.jsx)(MY.g, {
          label: YY("notificationSettings:friendRequests"),
          options: Zb.e.map((QY => ({
            value: QY,
            label: YY(xb[QY].label)
          }))),
          value: QY.friendRequestNotifications,
          onChange: YY => {
            CY.d.setClientEscMenuOptions({
              friendRequestNotifications: YY
            })
          },
          circleInfoText: (0, TY.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: Zb.e.map((QY => (0, TY.jsxs)("div", {
              children: [(0, TY.jsx)("b", {
                children: YY(xb[QY].label)
              }), ": ", YY(xb[QY].info)]
            }, QY)))
          })
        }), VY.featureFlags.useSocialFeatures && (0, TY.jsx)(MY.c, {
          label: YY("settingsMenu:showFriendOnlineToasts"),
          checked: QY.showFriendOnlineToasts,
          onClick: YY => {
            CY.d.setClientEscMenuOptions({
              showFriendOnlineToasts: YY
            })
          }
        }), null !== lY && (0, TY.jsxs)(TY.Fragment, {
          children: [(0, TY.jsx)(eb, {
            setting: "remindersOn",
            value: lY.remindersOn
          }), (0, TY.jsx)(eb, {
            setting: "hidden",
            value: lY.hidden
          })]
        }), (0, TY.jsx)(fb.e, {})]
      })
    }));
    var Gb = bY(912),
      Ab = bY(1033),
      Lb = bY(1092),
      mb = bY(5536),
      Pb = bY(5529),
      rb = bY(18),
      jb = bY(38180),
      cb = bY(38189),
      hb = bY(38205),
      wb = bY(6621),
      db = bY(38225),
      gb = bY(38229),
      zb = bY(38233),
      ib = bY(29);

    function ub(YY) {
      var QY, HY, vY;
      let {
        minChunkAddDist: qY,
        getValue: pY,
        onChange: ZY,
        setApplySettingsCallback: fY
      } = YY;
      const {
        t: oY
      } = (0, yY.B)(), {
        clientEscMenuOptions: FY
      } = (0, CY.o)(["clientEscMenuOptions", "showDistantNametags"]), [, DY] = (0, lY.useReducer)((YY => YY + 1), 0);
      (0, xY.e)("updatedChunkLoadDist", DY);
      const AY = (0, lY.useRef)(FY.antiAliasing),
        LY = (0, lY.useRef)(FY.useWebGpu),
        [mY, rY] = (0, lY.useState)(null),
        [jY, cY] = (0, lY.useState)(!1),
        [hY, wY] = (0, lY.useState)((() => (0, Pb.g)(VY.featureFlags.settings.canUseShaderPacks))),
        [dY] = (0, lY.useState)((() => CY.d.isWebGpuDefaultOff())),
        [gY] = (0, lY.useState)(Ab.l),
        [zY] = (0, lY.useState)(Lb.e),
        [iY] = (0, lY.useState)((() => !0 === ib.k.getItem(KY.vc)));
      (0, lY.useEffect)((() => {
        let YY = !1;
        return (0, VY.hasUsableWebGpuAdapter)().then((async QY => {
          const bY = !QY && await (0, zb.d)();
          YY || (rY(QY || bY), cY(bY))
        })), (0, Pb.k)(VY.featureFlags.settings.canUseShaderPacks) && (0, mb.g)().then((async QY => {
          const lY = null !== QY && await async function(YY) {
            const [{
              isShaderPackActive: QY
            }, {
              loadPageShaderPackCompiler: lY
            }] = await Promise.all([bY.e(183).then((() => bY(9471))), Promise.all([bY.e(104), bY.e(176)]).then((() => bY(9432)))]);
            return QY(YY, await lY())
          }(QY);
          YY || wY(lY)
        })), () => {
          YY = !0
        }
      }), []);
      const uY = (!(hY && !iY) || !jY) && mY,
        OY = (0, cb.d)(FY.useWebGpu, uY, hY, dY, gY, zY),
        WY = (0, BY.k)("lightingOverride"),
        tY = !(0, eY.E)(WY);
      let EY = "settingsMenu:enableLighting";
      tY && (EY = WY ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const UY = YY => {
          var QY, bY;
          const lY = null !== (QY = YY.antiAliasing) && void 0 !== QY ? QY : FY.antiAliasing,
            HY = null !== (bY = YY.useWebGpu) && void 0 !== bY ? bY : FY.useWebGpu,
            vY = lY !== AY.current || HY !== LY.current;
          fY(vY ? MY.o : null)
        },
        NY = (0, BY.k)("fogChunkDistanceOverride"),
        IY = (0, BY.k)("fogBlockDistanceOverride"),
        sY = !(0, eY.E)(NY) || !(0, eY.E)(IY),
        nY = sY ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [XY, RY] = (0, GY.d)(qY),
        [SY, JY] = (0, gb.b)(qY),
        kY = oY("settingsMenu:chunkLoadDistanceDeviceLimit"),
        YQ = Math.min(null !== (QY = pY("chunkHorizAddDist")) && void 0 !== QY ? QY : qY[0], SY),
        [QQ] = (0, lY.useState)((() => (0, PY.h)("chunkHorizAddDist"))),
        [bQ] = (0, lY.useState)((() => (0, PY.h)("chunkVertAddDist"))),
        lQ = !sY && (0, PY.c)(FY, YQ);
      return (0, TY.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, TY.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, TY.jsx)(MY.k, {
            name: oY("settingsMenu:horizontalChunkLoadDistance"),
            min: qY[0],
            max: XY,
            selectableMax: SY,
            cappedNote: kY,
            cappedNoteOnPush: !0,
            formatLabel: (0, PY.g)(SY, QQ, qY),
            step: 1,
            initValue: YQ,
            onChange: YY => {
              !0 === pY("showFog") && YY < pY("fogChunkDistance") && ZY("fogChunkDistance", YY), ZY("chunkHorizAddDist", YY, QQ.toSave(YY, SY, qY)), rb.n.Rp("updatedChunkLoadDist")
            },
            circleInfoText: oY("settingsMenu:chunkLoadDistanceInfo")
          }), (0, TY.jsx)(MY.k, {
            name: oY("settingsMenu:verticalChunkLoadDistance"),
            min: qY[1],
            max: RY,
            selectableMax: JY,
            cappedNote: kY,
            cappedNoteOnPush: !0,
            formatLabel: (0, PY.g)(JY, bQ, qY),
            step: 1,
            initValue: Math.min(null !== (HY = pY("chunkVertAddDist")) && void 0 !== HY ? HY : qY[1], JY),
            onChange: YY => {
              ZY("chunkVertAddDist", YY, bQ.toSave(YY, JY, qY)), rb.n.Rp("updatedChunkLoadDist")
            },
            circleInfoText: oY("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, TY.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, TY.jsx)(MY.c, {
            label: oY(nY),
            checked: FY.showFog,
            onClick: YY => {
              CY.d.setClientEscMenuOptions({
                showFog: YY
              })
            },
            disabled: sY,
            className: jQ()({
              SettingBoxWarning: lQ
            })
          }), (0, TY.jsx)(MY.k, {
            name: oY("settingsMenu:fogChunkDistance"),
            min: qY[0],
            max: Gb.f.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (vY = FY.fogChunkDistance) && void 0 !== vY ? vY : qY[0],
            onChange: YY => {
              CY.d.setClientEscMenuOptions({
                fogChunkDistance: YY
              }), rb.n.Rp("fogChunkDistanceChanged", YY)
            },
            circleInfoText: oY("settingsMenu:fogChunkDistanceInfo"),
            disabled: sY || !1 === pY("showFog"),
            className: jQ()({
              SettingBoxWarning: lQ
            })
          }), lQ && (0, TY.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: oY("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, TY.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, TY.jsx)(jb.d, {}), (0, TY.jsx)(hb.e, {})]
        }), (0, TY.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, TY.jsx)(MY.c, {
            label: oY("settingsMenu:chunkFadeIn"),
            checked: FY.chunkFadeIn,
            onClick: YY => {
              CY.d.setClientEscMenuOptions({
                chunkFadeIn: YY
              })
            },
            circleInfoText: oY("settingsMenu:chunkFadeInInfo")
          }), aY.devTools.supports("chunkBorders") && (0, TY.jsx)(MY.c, {
            label: oY("settingsMenu:showChunkBorders"),
            checked: FY.showChunkBorders,
            onClick: YY => {
              CY.d.setClientEscMenuOptions({
                showChunkBorders: YY
              })
            },
            circleInfoText: oY("settingsMenu:showChunkBordersInfo")
          }), (0, TY.jsx)(MY.c, {
            label: oY(EY),
            checked: FY.enableLighting,
            onClick: YY => {
              CY.d.setClientEscMenuOptions({
                enableLighting: YY
              })
            },
            disabled: tY
          }), (0, TY.jsx)(MY.c, {
            label: oY("settingsMenu:disableViewBobbing"),
            checked: FY.disableBobbing,
            onClick: YY => {
              CY.d.setClientEscMenuOptions({
                disableBobbing: YY
              })
            },
            circleInfoText: oY("settingsMenu:disableViewBobbingInfo")
          }), (0, TY.jsx)(MY.c, {
            label: oY("settingsMenu:antiAliasing"),
            checked: FY.antiAliasing,
            onClick: YY => {
              UY({
                antiAliasing: YY
              }), (0, wb.k)("antiAliasing"), CY.d.setClientEscMenuOptions({
                antiAliasing: YY
              })
            },
            circleInfoText: oY("settingsMenu:antiAliasingInfo")
          }), (0, TY.jsx)(MY.c, {
            label: oY("settingsMenu:pixelSmoothing"),
            checked: FY.pixelSmoothing,
            onClick: YY => {
              CY.d.setClientEscMenuOptions({
                pixelSmoothing: YY
              })
            },
            circleInfoText: oY("settingsMenu:pixelSmoothingInfo")
          }), (0, TY.jsx)(MY.c, {
            label: oY("settingsMenu:distantNametags"),
            checked: (0, db.c)(),
            onClick: YY => {
              CY.d.set({
                showDistantNametags: YY
              })
            },
            circleInfoText: oY("settingsMenu:distantNametagsInfo")
          }), (0, TY.jsx)(MY.c, {
            label: oY(OY.translationKey),
            checked: OY.checked,
            onClick: YY => {
              UY({
                useWebGpu: YY
              }), CY.d.setWebGpuSettingByToggle(YY)
            },
            circleInfoText: oY("settingsMenu:newWebGpuInfo"),
            disabled: OY.disabled
          })]
        })]
      })
    }
    var Ob = bY(12027),
      Wb = (bY(38239), bY(38244)),
      tb = bY(12039),
      Eb = bY(38246),
      Ub = bY(38254),
      Nb = bY(38265),
      Ib = bY(38280),
      sb = bY(38287),
      nb = bY(38296);
    let Mb = "sky";

    function ab() {
      const {
        t: YY
      } = (0, yY.B)(), {
        isTouchScreen: QY,
        gameState: bY,
        clientEscMenuOptions: HY
      } = (0, CY.o)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), vY = (0, nb.l)(), [qY, BY] = (0, lY.useState)(Mb), VY = YY => {
        Mb = YY, BY(YY)
      }, [pY, ZY] = (0, lY.useState)(!1);
      return (0, TY.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, TY.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, TY.jsx)(Ib.c, {
            className: "CrosshairPreviewStage",
            settings: vY,
            touch: QY,
            backdrop: qY,
            label: YY("crosshairSettings:preview"),
            children: (0, TY.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, TY.jsx)(Nb.e, {
                backdrop: qY,
                onChange: VY
              }), (0, TY.jsxs)(NY.Y, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  ZY(!0)
                },
                children: [(0, TY.jsx)(IY.e, {
                  name: "expand"
                }), " ", YY("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, TY.jsx)("div", {
          className: "SettingBox",
          children: (0, TY.jsx)(Nb.i, {
            settings: vY,
            touch: QY,
            backdrop: qY,
            onChange: nb.e
          })
        }), (0, TY.jsx)(sb.d, {
          settings: vY,
          onChange: nb.e
        }), QY && (0, TY.jsx)(tb.c, {
          note: (0, Wb.e)(QY, HY.touchActionButtons) ? YY("crosshairSettings:touchNote") : void 0
        }), (0, TY.jsx)(Eb.e, {
          settings: vY,
          onChange: nb.e
        }), pY && (0, TY.jsx)(Ub.c, {
          settings: vY,
          touch: QY,
          backdrop: qY,
          onBackdrop: VY,
          inGame: "inGame" === bY,
          onChange: nb.e,
          onClose: () => {
            ZY(!1)
          }
        })]
      })
    }
    var Xb = bY(12034),
      Tb = bY(7660),
      Rb = bY(38302),
      Sb = bY(38020),
      Jb = (bY(38320), bY(38012)),
      kb = bY(2116),
      Yl = bY(4846),
      Ql = bY(38325),
      bl = bY(38334),
      ll = bY(38337),
      Hl = bY(38346);

    function vl(YY, QY, bY) {
      return YY.attachmentsRefused && QY > 0 ? "feedback:sentWithoutAttachments" : YY.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : bl.s[bY]
    }

    function ql(YY) {
      let {
        onSent: QY
      } = YY;
      const {
        t: bY
      } = (0, yY.B)(), {
        gameState: HY
      } = (0, CY.o)(["gameState"]), vY = (0, Jb.i)(), [qY] = (0, lY.useState)(Ql.k), {
        opened: BY
      } = qY, [VY, pY] = (0, lY.useState)(BY.kind), [ZY, fY] = (0, lY.useState)(BY.categories), [oY, FY] = (0, lY.useState)(BY.severities), [xY, KY] = (0, lY.useState)(BY.text), [eY, DY] = (0, lY.useState)(BY.game), [GY, AY] = (0, lY.useState)([]), [LY, mY] = (0, lY.useState)(!1), [PY, rY] = (0, lY.useState)(null), [jY, cY] = (0, lY.useState)(0), hY = (0, lY.useRef)(!0), wY = (0, lY.useRef)(!1), dY = (0, lY.useRef)(BY);
      dY.current = {
        kind: VY,
        categories: ZY,
        severities: oY,
        text: xY,
        game: eY
      }, (0, lY.useEffect)((() => () => {
        hY.current = !1, wY.current || (0, Ql.m)(dY.current, qY)
      }), [qY]);
      const gY = "bug" === VY,
        zY = ZY[VY],
        iY = oY[VY],
        uY = xY.trim(),
        OY = uY.length >= vY.minTextLength,
        WY = null !== zY && OY && !LY,
        tY = "inGame" !== HY,
        EY = (0, ll.h)(),
        UY = (0, bl.p)(vY),
        IY = async () => {
          if (null === zY || !WY) return;
          mY(!0), rY(null);
          const YY = eY.trim(),
            bY = {
              kind: VY,
              category: zY,
              ...null === iY ? {} : {
                severity: iY
              },
              text: uY,
              files: GY,
              ...tY && "" !== YY ? {
                game: YY
              } : {}
            },
            lY = dY.current;
          let HY;
          wY.current = !0, (0, Ql.n)(lY, qY.owner);
          try {
            HY = await (0, Jb.r)(bY)
          } catch (yY) {
            console.warn("The feedback form's report threw", yY), HY = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === HY.ok) return (0, Ql.d)(lY), kb.j.showMessage({
            translationKey: vl(HY, GY.length, VY)
          }), void QY();
          if (!hY.current) {
            const YY = "disabled" === HY.reason ? "feedback:disabled" : (0, Ql.g)(lY) ? "feedback:failedKept" : "feedback:failed";
            return void kb.j.showMessage({
              translationKey: YY
            })
          }
          const BY = function(YY, QY) {
            switch (YY.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return (0, bl.r)(YY.refusal, QY);
              default:
                return "feedback:failed"
            }
          }(HY, vY);
          wY.current = !1, mY(!1), rY(BY)
        }, sY = gY ? Jb.d.map((YY => ({
          value: YY,
          label: bY(bl.e[YY])
        }))) : Jb.e.map((YY => ({
          value: YY,
          label: bY(bl.k[YY])
        })));
      return (0, TY.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, TY.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: LY,
          children: (0, TY.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, TY.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, TY.jsx)(Yl.e, {
                className: "PlayerFeedbackKind",
                ariaLabel: bY("feedback:title"),
                options: Jb.f.map((YY => ({
                  value: YY,
                  label: bY(bl.m[YY])
                }))),
                value: VY,
                onChange: pY
              })
            }), (0, TY.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, TY.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: bY("feedback:type")
              }), (0, TY.jsx)(bb.d, {
                options: sY,
                value: null !== zY && void 0 !== zY ? zY : "",
                placeholder: bY("feedback:chooseType"),
                disabled: LY,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: YY => {
                  if (gY && "social" === YY.value) return cY(jY + 1), void(0, Hl.e)(HY);
                  fY(gY ? {
                    ...ZY,
                    bug: YY.value
                  } : {
                    ...ZY,
                    feedback: YY.value
                  })
                }
              }, `${VY}-${jY}`)]
            }), (0, TY.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, TY.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: bY(bl.w[VY])
              }), (0, TY.jsx)(Yl.e, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: bY(bl.w[VY]),
                options: Jb.k.map((YY => ({
                  value: YY,
                  label: bY(bl.u[VY][YY])
                }))),
                value: iY,
                onChange: YY => {
                  FY({
                    ...oY,
                    [VY]: YY
                  })
                }
              })]
            }), tY && (0, TY.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, TY.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: bY("general:game")
              }), (0, TY.jsx)(nY.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: BY.game,
                placeholderText: bY("feedback:gamePlaceholder"),
                ariaLabel: bY("feedback:gamePlaceholder"),
                onValueChange: DY
              })]
            }), (0, TY.jsx)(nY.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: vY.maxTextLength,
              defaultValue: BY.text,
              placeholderText: bY(bl.h[VY]),
              ariaLabel: bY(bl.h[VY]),
              onValueChange: KY
            }), (0, TY.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, TY.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!OY && bY("feedback:tooShort", UY), OY && null === zY && bY("feedback:chooseTypeToSend")]
              }), (0, TY.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${xY.length} / ${vY.maxTextLength}`
              })]
            }), EY && (0, TY.jsx)(ll.e, {
              files: GY,
              onChange: AY,
              limits: vY,
              disabled: LY
            }), gY && (0, TY.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: bY("feedback:playerReportNote")
            })]
          })
        }), null !== PY && (0, TY.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: bY(PY, UY)
        }), (0, TY.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, TY.jsx)(NY.e, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              IY()
            },
            disabled: !WY,
            loading: LY,
            children: bY("feedback:send")
          })
        })]
      })
    }

    function Bl() {
      const [YY, QY] = (0, lY.useState)(0);
      return (0, lY.useEffect)((() => {
        (0, Sb.c)()
      }), []), (0, TY.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, TY.jsx)(ql, {
          onSent: () => {
            QY((YY => YY + 1))
          }
        }, YY)
      })
    }

    function Vl() {
      return Promise.all([bY.e(104), bY.e(176), bY.e(175), bY.e(171), bY.e(341)]).then((() => bY(43704))).then((YY => ({
        default: YY.ShaderPackCategory
      })), (YY => (console.error("Failed to load the shader pack settings", YY), {
        default: yl
      })))
    }

    function yl() {
      const {
        t: YY
      } = (0, yY.B)();
      return (0, TY.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: YY("shaderPack:tabLoadFailed")
      })
    }
    const pl = (0, lY.lazy)((() => bY.e(339).then((() => bY(43691))).then((YY => ({
        default: YY.BloxdInformation
      }))))),
      Zl = (0, lY.lazy)(Vl);

    function fl() {
      const YY = new Date,
        QY = 6 * (YY.getMonth() + YY.getDate()) % KY.z.length;
      return [...KY.z, ...KY.z].slice(QY, QY + 6)
    }

    function Cl() {
      const {
        t: YY
      } = (0, yY.B)(), [QY] = (0, lY.useState)(fl);
      return (0, TY.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, TY.jsxs)("div", {
          className: "SettingBox",
          children: [(0, TY.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: YY("settingsMenu:unblockedDomainsDescription")
          }), (0, TY.jsx)("div", {
            className: "AlternativeDomainsList",
            children: QY.map((YY => (0, TY.jsxs)(NY.e, {
              onClick: () => {
                window.open(`https://${YY}`)
              },
              children: [(0, TY.jsx)(IY.e, {
                name: "arrow-up-right-from-square"
              }), " ", YY]
            }, YY)))
          })]
        })
      })
    }
    const ol = (0, lY.memo)((function(YY) {
      let {
        tab: QY,
        inGame: bY,
        minChunkAddDist: HY,
        setApplySettingsCallback: vY
      } = YY;
      switch (QY) {
        case "account":
          return (0, TY.jsx)(kQ, {
            inGame: bY
          });
        case "general":
          return (0, TY.jsx)(Vb, {
            inGame: bY
          });
        case "audio":
          return (0, TY.jsx)(pb, {});
        case "notifications":
          return (0, TY.jsx)(Db, {});
        case "graphics":
          return (0, TY.jsx)(ub, {
            minChunkAddDist: HY,
            getValue: PY.f,
            onChange: PY.j,
            setApplySettingsCallback: vY
          });
        case "texturePack":
          return (0, TY.jsx)(Tb.c, {});
        case "Cf":
          return (0, TY.jsx)(lY.Suspense, {
            fallback: (0, TY.jsx)(sY.d, {}),
            children: (0, TY.jsx)(Zl, {
              setApplySettingsCallback: vY
            })
          });
        case "controls":
          return (0, TY.jsx)(Ob.g, {});
        case "crosshair":
          return (0, TY.jsx)(ab, {});
        case "controller":
          return (0, TY.jsx)(Xb.c, {});
        case "information":
          return (0, TY.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, TY.jsx)("div", {
              className: "SettingBox",
              children: (0, TY.jsx)(lY.Suspense, {
                fallback: null,
                children: (0, TY.jsx)(pl, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, TY.jsx)(Cl, {});
        case "replayViewer":
          return (0, TY.jsx)(Rb.c, {});
        case "developerTools":
          return (0, TY.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, TY.jsx)(RY, {
              setApplySettingsCallback: vY
            })
          });
        case "feedback":
          return (0, TY.jsx)(Bl, {})
      }
    }));

    function Fl(YY) {
      return YY ? "general" : "account"
    }
    const xl = new Map,
      Kl = [2, 2],
      el = (0, lY.memo)((function(YY) {
        let {
          show: QY
        } = YY;
        const {
          gameState: bY,
          openSettingsCategory: HY
        } = (0, CY.o)(["gameState", "openSettingsCategory"]), {
          userContext: rY
        } = (0, vY.c)(), {
          t: cY
        } = (0, yY.B)(), wY = (0, tY.e)(), dY = (0, lY.useContext)(EY.m).tabs, [gY, iY] = (0, lY.useState)(null), uY = (0, lY.useRef)(null), IY = (0, BY.k)("minChunkAddDist"), sY = "inGame" === bY, [nY, MY] = (0, lY.useState)({
          tab: Fl(sY),
          seq: 0
        }), aY = (0, lY.useRef)(0), [XY, RY] = (0, lY.useState)(null), SY = (0, lY.useRef)(XY);
        SY.current = XY;
        const [JY, kY] = (0, lY.useState)(!1), YQ = (0, lY.useRef)(null), QQ = (0, xY.f)(fY.l, (0, fY.d)()), bQ = (YY, QY, bY) => {
          switch (YY) {
            case "replayViewer":
              return sY;
            case "developerTools":
              return (0, qY.d)(rY);
            case "texturePack":
              return VY.featureFlags.settings.canChangeTexturePack;
            case "Cf":
              return VY.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return VY.featureFlags.useSocialFeatures || null !== rY.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== DY.siteUsed;
            case "controller":
              return VY.featureFlags.useControllerSupport && (QQ || "controller" === QY);
            case "feedback":
              return bY;
            default:
              return !0
          }
        }, lQ = nY.tab, HQ = Object.keys(LY.c).filter((YY => bQ(YY, lQ, wY || JY))), vQ = HQ.includes(lQ) ? lQ : Fl(sY), [qQ, BQ] = (0, lY.useState)(!1);
        if (qQ !== QY && (BQ(QY), aY.current++, QY)) {
          const YY = CY.d.get("openSettingsCategory");
          YQ.current = YY, kY(wY);
          const QY = (0, mY.k)() ? xl.get(sY) : void 0,
            bY = null !== YY && void 0 !== YY ? YY : QY;
          MY({
            tab: void 0 !== bY && bQ(bY, bY, wY) ? bY : Fl(sY),
            seq: nY.seq + 1
          }), RY(null)
        }(0, xY.e)("toggleFullCoordinateOverlay", (() => {
          const YY = (0, PY.f)("showCoordinates") && (0, PY.f)("showChunkCoordinates") && (0, PY.f)("showFPS");
          (0, PY.j)("showCoordinates", !YY), (0, PY.j)("showChunkCoordinates", !YY), (0, PY.j)("showFPS", !YY)
        }));
        const VQ = null !== gY && void 0 !== gY ? gY : dY;
        (0, lY.useEffect)((() => {
          if (QY && null !== VQ) return function(YY) {
            if (hY) return () => {};
            let QY = null,
              bY = null;
            const lY = () => {
                var YY;
                null !== bY && (clearTimeout(bY), bY = null), null === (YY = QY) || void 0 === YY || YY.disconnect(), QY = null
              },
              HY = () => {
                const QY = zY(YY);
                null !== QY && (hY = !0, lY(), (0, jY.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: WY(window.location.hostname, OY(QY))
                }))
              };
            return bY = setTimeout((() => {
              bY = null, HY(), hY || (QY = new MutationObserver(HY), QY.observe(YY, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), lY
          }(VQ)
        }), [QY, VQ]), (0, lY.useLayoutEffect)((() => {
          null !== uY.current && (uY.current.scrollTop = 0)
        }), [nY.seq]), (0, lY.useEffect)((() => {
          if ((0, eY.E)(IY)) return;
          const [YY, QY] = (0, ZY.h)(), [bY, lY] = (0, GY.d)(IY), HY = (0, AY.g)(IY[0], YY, bY), vY = (0, AY.g)(IY[1], QY, lY);
          pY.gameBridge.send("setChunkAddDistance", {
            horizontal: HY,
            vertical: vY
          })
        }), [IY]);
        const yQ = (0, lY.useCallback)((YY => {
            RY((() => YY))
          }), []),
          pQ = (0, lY.useRef)(!1),
          ZQ = (0, lY.useCallback)((async () => {
            const YY = SY.current;
            if (null !== YY) {
              SY.current = null, RY(null), pQ.current = !0;
              try {
                await YY()
              } finally {
                pQ.current = !1
              }
            }
          }), []),
          fQ = (0, lY.useCallback)((async YY => {
            xl.set(sY, YY);
            const QY = ++aY.current;
            YY !== vQ && await ZQ(), QY === aY.current && MY((QY => ({
              tab: YY,
              seq: QY.seq + 1
            })))
          }), [sY, vQ, ZQ]);
        return (0, lY.useEffect)((() => {
          if (null !== HY) {
            if (CY.d.set({
                openSettingsCategory: null
              }), YQ.current === HY) return YQ.current = null, void xl.set(sY, HY);
            fQ(HY)
          }
        }), [HY, sY, fQ]), (0, lY.useEffect)((() => {
          if (QY) return oY.c.registerStepBack((() => !!pQ.current || null !== SY.current && (ZQ().then((() => {
            (0, FY.w)(oY.c.stack()) === KY.n.SETTINGS && oY.c.back()
          })), !0)))
        }), [QY, ZQ]), QY ? (0, TY.jsx)(UY.d, {
          tabs: HQ.map((YY => ({
            value: YY,
            icon: LY.c[YY].icon,
            label: cY(LY.c[YY].displayName)
          }))),
          value: vQ,
          ariaLabel: cY("general:settings"),
          swipeable: !0,
          tabsRef: iY,
          onChange: YY => {
            fQ(YY)
          },
          children: (0, TY.jsx)("div", {
            ref: uY,
            className: "SettingsMenu",
            children: (0, TY.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, TY.jsx)(ol, {
                tab: vQ,
                inGame: sY,
                minChunkAddDist: null !== IY && void 0 !== IY ? IY : Kl,
                setApplySettingsCallback: yQ
              }, vQ), null !== XY && (0, TY.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, TY.jsx)(NY.e, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    ZQ()
                  },
                  children: cY("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var Dl = bY(38351),
      Gl = bY(38365),
      Al = bY(6682),
      Ll = bY(6057),
      ml = bY(6159),
      Pl = bY(38374),
      rl = bY(38447),
      jl = (bY(38356), bY(38449)),
      cl = bY(4179),
      hl = bY(38046);
    const wl = (0, lY.lazy)((() => Promise.resolve().then((() => bY(6939))).then((YY => YY.inGameUiLoaded().then((() => ({
        default: YY.Lobbyleaderboard
      }))))))),
      dl = (0, lY.lazy)((() => Promise.all([bY.e(312), bY.e(342), bY.e(336)]).then((() => bY(43740))).then((YY => ({
        default: YY.LobbyManageView
      })))));

    function gl(YY) {
      let {
        show: QY
      } = YY;
      return QY ? (0, TY.jsx)(zl, {}) : null
    }

    function zl() {
      const {
        t: YY
      } = (0, yY.B)(), QY = (0, cl.b)();
      return (0, TY.jsxs)(lY.Suspense, {
        fallback: (0, TY.jsx)("div", {
          className: "CharacterCustomisationLoading",
          children: (0, TY.jsx)(sY.d, {})
        }),
        children: [QY && (0, TY.jsx)(dl, {
          leaderboard: (0, TY.jsx)(wl, {})
        }), !QY && (0, TY.jsxs)(UY.b, {
          children: [(0, TY.jsx)(hl.c, {
            tabs: [{
              value: "leaderboard",
              icon: "trophy",
              label: YY("lobbyManage:leaderboard")
            }],
            value: "leaderboard",
            ariaLabel: YY("general:lobby"),
            onChange: () => {}
          }), (0, TY.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            children: [(0, TY.jsx)(jl.b, {}), (0, TY.jsx)(wl, {})]
          })]
        })]
      })
    }
    var il = bY(4347),
      ul = bY(12001),
      Ol = bY(1626),
      Wl = bY(4904),
      tl = bY(5085),
      El = bY(717),
      Ul = bY(4710),
      Nl = bY(5386),
      Il = bY(4110),
      sl = bY(1200),
      nl = bY(38457);
    const Ml = {
      radius: 50,
      min: 36,
      max: 70
    };

    function al() {
      const {
        userContext: YY
      } = (0, vY.c)(), QY = (0, lY.useRef)(null), bY = (0, Nl.g)("pauseMenu"), HY = (0, sl.e)("(max-aspect-ratio: 2/3)"), [qY, BY] = (0, lY.useState)(!1), [VY, yY] = (0, lY.useState)(!1), [pY, ZY] = (0, lY.useState)(!1), fY = (0, lY.useCallback)((YY => {
        QY.current = YY, BY(null !== YY), null === YY && yY(!1)
      }), []), CY = (0, lY.useMemo)((() => {
        var QY;
        return {
          name: YY === kY.NULL_USER_CONTEXT ? "" : YY.getPlayerName(),
          ranks: YY.getPlayerRanks(),
          nameColour: null !== (QY = YY.getPlayerCosmetics().nameColour) && void 0 !== QY ? QY : El.e
        }
      }), [YY]), oY = YY.getPlayerCosmetics(), FY = JSON.stringify(oY);
      (0, lY.useEffect)((() => {
        var YY;
        null !== (YY = QY.current) && void 0 !== YY && YY.isReady() && QY.current.setAllCosmetics(oY)
      }), [FY]);
      const xY = (0, TY.jsx)("div", {
          className: "PauseMenuCharacterFallback",
          children: (0, TY.jsx)(Il.e, {
            cosmetics: oY
          })
        }),
        KY = (0, TY.jsx)("div", {
          className: "PauseMenuCharacterLoading",
          children: (0, TY.jsx)(sY.d, {})
        });
      if (bY || pY) return (0, TY.jsx)("div", {
        className: "PauseMenuCharacter",
        children: xY
      });
      const eY = qY && !VY;
      return (0, TY.jsx)("div", {
        className: jQ()("PauseMenuCharacter", {
          Undressed: eY
        }),
        children: (0, TY.jsxs)(lY.Suspense, {
          fallback: KY,
          children: [(0, TY.jsx)(Ul.e, {
            ref: fY,
            owner: "pauseMenu",
            nametag: CY,
            zoom: HY ? void 0 : Ml,
            still: !(0, nl.x)(oY),
            onReady: () => {
              QY.current.setAllCosmetics(oY)
            },
            onDrawn: () => {
              yY(!0)
            },
            onSetupFailed: () => {
              ZY(!0)
            }
          }), eY && KY]
        })
      })
    }
    var Xl = bY(2596),
      Tl = bY(4210),
      Rl = bY(38467);

    function Sl(YY) {
      let {
        canInvite: QY
      } = YY;
      const {
        t: bY
      } = (0, yY.B)(), {
        shownLobbyName: lY
      } = (0, Xl.k)("connectedGame"), HY = (0, Rl.e)();
      return (0, TY.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, TY.jsx)(Jl, {
          gameTitle: HY,
          lobbyName: lY
        }), QY && (0, TY.jsxs)(NY.Y, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: Tl.h,
          children: [(0, TY.jsx)(IY.e, {
            name: "user-plus"
          }), bY("general:invite")]
        })]
      })
    }

    function Jl(YY) {
      let {
        gameTitle: QY,
        lobbyName: bY
      } = YY;
      const HY = (0, lY.useRef)(null),
        [vY, qY] = (0, lY.useState)("closed"),
        [BY, VY] = (0, lY.useState)(!1);
      (0, lY.useLayoutEffect)((() => {
        const YY = HY.current,
          QY = new ResizeObserver((() => {
            const QY = Array.from(YY.children).some((YY => YY.scrollWidth > YY.clientWidth));
            VY(QY), QY || qY("closed")
          }));
        return QY.observe(YY), () => {
          QY.disconnect()
        }
      }), [QY, bY]);
      const yY = "closed" !== vY && BY;
      return (0, TY.jsxs)("div", {
        className: jQ()("PauseMenuGameNames", {
          Expandable: BY
        }),
        ...BY ? (0, NY.fb)() : {},
        "aria-expanded": BY ? "open" === vY : void 0,
        onClick: BY ? () => {
          qY("open" === vY ? "closing" : "open")
        } : void 0,
        children: [(0, TY.jsxs)("div", {
          ref: HY,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === vY || void 0,
          children: [(0, TY.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === QY && (0, TY.jsx)(sY.d, {}), QY]
          }), bY && (0, TY.jsxs)(TY.Fragment, {
            children: [(0, TY.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, TY.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: bY
            })]
          })]
        }), yY && (0, TY.jsxs)("div", {
          className: jQ()("PauseMenuGameNamesFull", {
            Closing: "closing" === vY
          }),
          onAnimationEnd: () => {
            "closing" === vY && qY("closed")
          },
          children: [(0, TY.jsxs)("div", {
            children: [null === QY && (0, TY.jsx)(sY.d, {}), QY]
          }), bY && (0, TY.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: bY
          })]
        })]
      })
    }
    var kl = bY(1425),
      YH = bY(1413),
      QH = bY(3937);

    function bH() {
      const {
        t: YY
      } = (0, yY.B)();
      return (0, DY.isDiscordClient)() ? (0, TY.jsx)(NY.R, {
        onClick: () => {
          (0, UQ.q)()
        },
        children: (0, TY.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, TY.jsx)(IY.e, {
            name: "right-from-bracket"
          }), YY("settingsMenu:exitGame")]
        })
      }) : null
    }

    function lH() {
      const {
        t: YY
      } = (0, yY.B)(), {
        userContext: QY,
        isUserContextUpdating: bY
      } = (0, vY.c)(), lY = (0, BQ.g)({
        enabled: !bY && !QY.isLoggedIn()
      });
      return null === lY || 0 === lY.length ? null : (0, TY.jsx)(NY.e, {
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          oY.c.openAccountSettings()
        },
        children: (0, TY.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, TY.jsx)(IY.e, {
            name: "triangle-exclamation"
          }), YY("auth:login")]
        })
      })
    }

    function HH() {
      const {
        userContext: YY
      } = (0, vY.c)(), QY = YY.getPlayerCosmetics().profileEffect, bY = QY ? QH.f[QY] : void 0;
      return (0, TY.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [bY && (0, TY.jsx)(bY, {
          simple: !0
        }), (0, kl.b)().motion && (0, TY.jsx)(YH.d, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var vH = bY(2506),
      qH = bY(38474),
      BH = bY(4393),
      VH = bY(4141),
      yH = bY(11835);
    const pH = (0, il.c)() ? {
      Label: (0, lY.lazy)((() => Promise.all([bY.e(303), bY.e(334), bY.e(302), bY.e(314), bY.e(337), bY.e(335), bY.e(333)]).then((() => bY(43525))).then((YY => ({
        default: YY.AchievementsTabLabel
      }))))),
      Shown: (0, lY.lazy)((() => Promise.all([bY.e(303), bY.e(334), bY.e(302), bY.e(314), bY.e(337), bY.e(335), bY.e(333)]).then((() => bY(43525))).then((YY => ({
        default: YY.AchievementsTabShown
      })))))
    } : null;

    function ZH(YY) {
      let {
        action: QY
      } = YY;
      const {
        isTouchScreen: bY
      } = (0, CY.o)(["isTouchScreen"]), lY = (0, mY.y)();
      return bY && !lY ? null : (0, TY.jsx)(vH.b, {
        className: "PauseMenuKey",
        noaAction: QY,
        padHidesKey: !0
      })
    }

    function fH(YY) {
      let {
        page: QY,
        icon: bY,
        Button: lY = NY.e,
        className: HY,
        title: vY,
        analyticsClick: qY,
        padDefaultFocus: BY,
        children: VY
      } = YY;
      return (0, TY.jsx)(lY, {
        className: HY,
        title: vY,
        analyticsClick: qY,
        padDefaultFocus: BY,
        padKey: `pauseMenu-${QY}`,
        touchPressOn: "pointerup",
        onClick: () => {
          oY.c.openPage(QY)
        },
        children: (0, TY.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, TY.jsx)(IY.e, {
            name: bY
          }), VY]
        })
      })
    }

    function CH(YY) {
      let {
        icon: QY,
        name: bY,
        padKey: lY,
        className: HY,
        analyticsClick: vY,
        onClick: qY,
        children: BY
      } = YY;
      return (0, TY.jsxs)(NY.Y, {
        className: jQ()("PauseMenuIconButton", HY),
        title: bY,
        analyticsClick: vY,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: lY,
        onClick: qY,
        children: [(0, TY.jsx)(IY.e, {
          name: QY
        }), bY && (0, TY.jsx)("span", {
          className: "VisuallyHidden",
          children: bY
        }), BY && (0, TY.jsx)("span", {
          className: "PauseMenuIconBadges",
          children: BY
        })]
      })
    }

    function oH(YY) {
      let {
        page: QY,
        labelled: bY = !1,
        ...lY
      } = YY;
      return bY ? (0, TY.jsxs)(fH, {
        page: QY,
        icon: lY.icon,
        className: lY.className,
        title: lY.name,
        analyticsClick: lY.analyticsClick,
        children: [lY.name && (0, TY.jsx)("span", {
          className: "PauseMenuIconName",
          children: lY.name
        }), lY.children]
      }) : (0, TY.jsx)(CH, {
        ...lY,
        padKey: `pauseMenu-${QY}`,
        onClick: () => {
          oY.c.openPage(QY)
        }
      })
    }

    function FH(YY) {
      let {
        show: QY
      } = YY;
      const {
        t: bY
      } = (0, yY.B)(), {
        gameState: HY
      } = (0, CY.o)(["gameState"]), vY = (0, tl.g)(), qY = (0, GQ.E)(), {
        view: pY
      } = (0, Cb.x)(), ZY = (0, VH.D)().length > 0, fY = !!(0, BY.k)("canCustomiseChar"), FY = (0, VH.B)(), xY = (0, BY.k)("lobbyLeaderboardInfo"), eY = (0, BY.k)("lobbyManage"), DY = (0, VH.A)(), GY = "dot" === qY || null === qY && "ready" === (null === pY || void 0 === pY ? void 0 : pY.kind), AY = "inGame" === HY, LY = !AY || fY, mY = pH && (0, TY.jsx)(oH, {
        page: KY.w,
        icon: "trophy",
        labelled: !AY,
        className: "PauseMenuAchievements",
        children: (0, TY.jsx)(lY.Suspense, {
          fallback: null,
          children: (0, TY.jsx)(pH.Label, {
            labelled: !AY
          })
        })
      });
      return (0, TY.jsxs)("div", {
        className: jQ()("PauseMenuScroll", {
          PauseMenuHub: !AY
        }),
        style: QY ? void 0 : {
          display: "none"
        },
        children: [!AY && (0, TY.jsx)(HH, {}), (0, TY.jsxs)("div", {
          className: "PauseMenu",
          children: [(0, TY.jsxs)("div", {
            className: "PauseMenuMain",
            children: [(0, TY.jsxs)("div", {
              className: "PauseMenuHeader",
              children: [(0, TY.jsxs)("div", {
                className: "PauseMenuHeaderLogo",
                children: [(0, TY.jsx)(sY.d, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), AY && (0, TY.jsx)(Sl, {
                canInvite: ZY
              })]
            }), AY && (0, TY.jsx)(NY.n, {
              padDefaultFocus: !0,
              touchPressOn: "pointerup",
              onClick: () => {
                oY.c.close(), (0, Ol.u)(Ol.e)
              },
              children: (0, TY.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, TY.jsx)(IY.e, {
                  name: "play"
                }), bY("general:resume")]
              })
            }), (0, Cb.o)(pY) && (0, TY.jsxs)(fH, {
              page: KY.n.COSMETIC_SHOP,
              icon: "store",
              Button: NY.J,
              children: [bY("store:title"), "new" === qY && (0, TY.jsx)(qH.d, {}), GY && (0, TY.jsx)("span", {
                className: "PauseMenuStoreDot"
              })]
            }), (0, TY.jsx)(fH, {
              page: KY.n.SETTINGS,
              icon: "gear",
              className: "PauseMenuSettings",
              padDefaultFocus: !AY,
              children: bY("general:settings")
            }), AY && (0, TY.jsx)(NY.R, {
              className: "PauseMenuLeave",
              touchPressOn: "pointerup",
              onClick: () => {
                (0, ul.e)()
              },
              children: (0, TY.jsxs)("span", {
                className: "PauseMenuButtonLabel",
                children: [(0, TY.jsx)(IY.e, {
                  name: "right-from-bracket"
                }), bY("settingsMenu:exitGame")]
              })
            }), !AY && (0, TY.jsx)(lH, {}), !AY && (0, TY.jsx)(bH, {}), (0, TY.jsxs)("div", {
              className: jQ()("PauseMenuIconRow", {
                PauseMenuIconRowLabelled: !AY
              }),
              children: [VY.featureFlags.useSocialFeatures && (0, TY.jsx)(oH, {
                page: KY.n.SOCIAL,
                icon: "user-group",
                name: bY("socialBar:social"),
                labelled: !AY,
                analyticsClick: {
                  id: "social.open_menu",
                  value: "menu_tab"
                },
                children: (0, TY.jsx)(BH.e, {})
              }), vY && (0, TY.jsx)(oH, {
                page: KY.n.SEASON_PASS,
                icon: "ticket-perforated",
                name: AY ? (0, Wl.E)(bY, vY.seasonId) : bY("seasonPass:title"),
                className: jQ()({
                  PauseMenuChristmasButton: !AY && (0, kl.b)().theme
                }),
                labelled: !AY
              }), mY && pH && (0, TY.jsx)(lY.Suspense, {
                fallback: mY,
                children: (0, TY.jsx)(pH.Shown, {
                  children: mY
                })
              }), AY && (0, yH.c)({
                lobbyLeaderboardInfo: xY,
                lobbyManage: eY
              }) && (0, TY.jsx)(CH, {
                icon: VH.r.icon,
                name: bY("general:lobby"),
                padKey: `pauseMenu-${KY.n.LOBBY_LEADERBOARD}`,
                onClick: VH.r.open
              }), AY && FY && (0, TY.jsx)(CH, {
                icon: VH.x.icon,
                name: bY("general:tasksAndLeaderboards"),
                padKey: "pauseMenu-tasks",
                onClick: VH.x.open
              }), AY && DY && (0, TY.jsx)(CH, {
                icon: DY.icon,
                name: bY("general:codeEditor"),
                padKey: "pauseMenu-codeEditor",
                onClick: DY.open
              })]
            })]
          }), (0, TY.jsxs)("div", {
            className: "PauseMenuPlayer",
            children: [QY && (0, TY.jsx)(al, {}), LY && (0, TY.jsxs)(fH, {
              page: KY.n.CUSTOMISATION,
              icon: "shirt",
              children: [bY("general:customize"), (0, TY.jsx)(ZH, {
                action: "OpenCharacterCustomization"
              })]
            })]
          })]
        })]
      })
    }
    bY(4518), bY(38478);
    var xH = bY(4809),
      KH = bY(2001),
      eH = bY(4084),
      DH = bY(4550),
      GH = bY(4564),
      AH = bY(4492),
      LH = bY(1905),
      mH = bY(4688),
      PH = bY(4558),
      rH = bY(4852),
      jH = bY(3172),
      cH = bY(5016),
      hH = bY(3168),
      wH = bY(38482),
      dH = bY(3067),
      gH = bY(5010),
      zH = bY(5020),
      iH = bY(4980),
      uH = bY(38484),
      OH = bY(38538),
      WH = bY(4704),
      tH = bY(38543),
      EH = bY(4460),
      UH = bY(38551),
      NH = bY(38569);
    const IH = {
        kind: "board"
      },
      sH = {
        display: "none"
      };
    let nH = !1;
    (0, GQ.w)(GH.prefetchBillingOfferings);
    const MH = (0, lY.memo)((function(YY) {
      var QY;
      let {
        show: bY
      } = YY;
      const {
        t: HY
      } = (0, yY.B)(), {
        userContext: qY
      } = (0, vY.c)(), BY = (0, LQ.usePurchasesAllowed)(), VY = qY !== kY.NULL_USER_CONTEXT, pY = (0, cH.k)(qY, bY), [ZY, fY] = (0, xH.c)(), {
        page: FY,
        urlMode: xY,
        goTo: KY
      } = (0, hH.f)(), eY = function(YY) {
        return "superRank" === YY.kind ? "superRank" : "pack" === YY.kind ? YY.pack : null
      }(FY), {
        gameState: DY
      } = (0, CY.o)(["gameState"]), GY = (0, oY.e)(), AY = "landingPage" === DY;
      (0, wH.b)(bY && GY && AY, "pack" === FY.kind), (0, eQ.j)(bY), (0, lY.useEffect)((() => {
        GY && (0, GH.prefetchBillingOfferings)()
      }), [GY]), (0, lY.useEffect)((() => {
        GY && !bY && AY && (0, dH.t)()
      }), [GY, bY, AY]);
      const [LY, mY] = (0, lY.useState)(0), PY = (0, lY.useRef)(0), [rY, cY] = (0, lY.useState)(null), [hY, wY] = (0, lY.useState)(null), [dY, gY] = (0, lY.useState)(null), [zY, iY] = (0, lY.useState)(null), [uY, OY] = (0, lY.useState)(0), WY = (0, lY.useRef)(null), tY = (0, lY.useRef)(null), [NY, IY] = (0, lY.useState)(!1), sY = (0, lY.useRef)(null), nY = (0, lY.useRef)(null), MY = (0, lY.useRef)(null), aY = (0, lY.useRef)(!1), XY = (0, GQ.D)(), RY = (0, lY.useRef)(0);

      function SY() {
        mY((YY => YY + 1))
      }(0, lY.useEffect)((() => {
        if (bY) {
          if (nH = !0, (0, GQ.l)(), XY && XY.seq !== RY.current) {
            var YY;
            RY.current = XY.seq, "loginResume" !== XY.source && (0, GQ.A)();
            const QY = (0, GQ.b)(XY);
            xY || KY(QY), iY(null !== (YY = XY.highlight) && void 0 !== YY ? YY : null);
            const bY = "newPlayerDeal" === XY.source || "loginResume" === XY.source && void 0 !== XY.highlight && (0, EH.d)(qY).includes(XY.highlight);
            OY((YY => bY ? YY + 1 : 0)), wY(null), "gift" === XY.mode && XY.giftRecipientName ? pY.choose(XY.giftRecipientName, "prefilled") : pY.clear(), "gift" !== XY.mode || XY.giftRecipientName || SY()
          }
        } else OY(0)
      }), [bY, XY]), (0, GQ.B)(bY, XY, (YY => {
        (0, jY.reportAnalyticsClick)({
          id: "store.open",
          value: YY
        })
      }));
      const JY = (0, EH.O)(),
        YQ = null !== zY && null === JY && null === (0, EH.f)((0, EH.b)(qY)) && (0, EH.d)(qY).includes(zY);
      (0, lY.useEffect)((() => {
        if (!zY) return;
        const YY = setTimeout((() => {
          iY(null)
        }), YQ ? 15e3 : 4e3);
        return () => {
          clearTimeout(YY)
        }
      }), [zY, YQ]), (0, lY.useLayoutEffect)((() => {
        if (!bY) return nY.current = null, void(MY.current = null);
        var YY, QY;
        if (eY) return nY.current = eY, void(null === (YY = tY.current) || void 0 === YY || null === (QY = YY.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === QY || QY.focus());
        const lY = WY.current;
        if (lY && nY.current) {
          const YY = MY.current;
          null !== YY && (lY.scrollTop = YY);
          const QY = lY.querySelector(`[data-store-item="${nY.current}"]`);
          if (QY) {
            const bY = QY.getBoundingClientRect(),
              HY = lY.getBoundingClientRect();
            QY.focus({
              preventScroll: null !== YY && bY.bottom > HY.top && bY.top < HY.bottom
            })
          }
          nY.current = null
        }
      }), [eY, bY]), (0, lY.useEffect)((() => {
        wY(null)
      }), [pY.query, eY]), (0, lY.useEffect)((() => {
        if (!dY) return;
        const YY = setTimeout((() => {
          gY(null)
        }), 8e3);
        return () => {
          clearTimeout(YY)
        }
      }), [dY]);
      const QQ = qY.superRankInfo,
        bQ = qY.getOwnedCosmeticPacks(),
        HQ = (0, jH.t)(pY.query),
        vQ = (0, jH.e)({
          mode: HQ,
          playerKnown: VY,
          superRankInfo: QQ,
          soldTierId: (0, fQ.v)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: bQ,
          packs: KH.q,
          recipient: pY.recipient
        }),
        qQ = qY.isLoggedIn();
      (0, lY.useEffect)((() => {
        if (!qQ || !bY) return;
        const YY = (0, EH.d)(qY),
          QY = (0, GQ.A)((QY => !0 !== QY.newPlayerDeal && !YY.includes(QY.item))),
          lY = QY && (0, jH.p)(QY, KH.q);
        QY && lY && ((0, jY.reportAnalyticsClick)({
          id: "store.login_resume",
          value: QY.item
        }), (0, GQ.o)(lY))
      }), [qQ, bY]);
      const BQ = bY && "gift" === HQ,
        VQ = (0, lY.useRef)(BQ);
      VQ.current = BQ;
      const yQ = "none" !== pY.recipient.status,
        pQ = (0, lY.useRef)(!1);
      (0, lY.useEffect)((() => {
        BQ ? yQ && !pQ.current && (pQ.current = !0, (0, NH.b)((() => VQ.current))) : pQ.current = !1
      }), [BQ, yQ]);
      const ZQ = (0, jH.v)({
        superRankDaysLeft: vQ.superRankDaysLeft,
        openedThisSession: nH || bY,
        seenNewItems: (0, GQ.k)()
      });
      (0, lY.useEffect)((() => {
        (0, GQ.x)(ZQ)
      }), [ZQ]);
      const CQ = "self" === HQ,
        oQ = (0, tH.f)(bY, bY && CQ && "board" === FY.kind);
      if (!bY || !BY) return NY && IY(!1), null;
      const FQ = fY > ZY,
        xQ = FQ && ZY <= 700,
        KQ = !xQ && fY <= 420,
        DQ = "gift" === HQ ? (0, jH.l)(pY.recipient) : null,
        AQ = null !== rY,
        mQ = "gift" === HQ ? {
          name: DQ,
          cosmetics: pY.recipientCosmetics,
          gift: !0
        } : {
          name: VY && qY.getPlayerName() || null,
          cosmetics: qY.getPlayerCosmetics(),
          gift: !1
        };

      function PQ(YY, QY) {
        (0, jY.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${QY?"gift":"self"}:${YY}`
        }), QY && (pY.recordGift(QY.name, YY), rQ(QY))
      }

      function rQ(YY) {
        (0, cH.g)({
          name: YY.name,
          cosmetics: YY.cosmetics
        }), KY(IH), gY((QY => {
          var bY;
          return {
            name: YY.name,
            seq: (null !== (bY = null === QY || void 0 === QY ? void 0 : QY.seq) && void 0 !== bY ? bY : 0) + 1
          }
        }))
      }
      async function hQ(YY) {
        var QY, bY;
        if (aY.current) return;
        wY(null), iY(null);
        const lY = "gift" === HQ ? {
          name: (0, jH.l)(pY.recipient),
          cosmetics: pY.recipientCosmetics
        } : null;
        if (lY && !lY.name) return void SY();
        const HY = "superRank" === YY ? (0, fQ.v)(Date.now()).id : (0, eH.b)(YY),
          vY = (0, GQ.g)();
        aY.current = !0;
        const qY = await (0, PH.f)(HY, null !== (QY = null === lY || void 0 === lY ? void 0 : lY.name) && void 0 !== QY ? QY : null, lQ.e, vY);
        if (aY.current = !1, !qY) return;
        cY(YY);
        const BY = await AH.premiumCurrencyWalletStore.purchase(HY, null !== (bY = null === lY || void 0 === lY ? void 0 : lY.name) && void 0 !== bY ? bY : null, qY, vY);
        if (cY(null), BY) return BY === DH.c.rankTierNotSold && (0, eQ.e)(HY), void wY(BY);
        PQ(YY, lY), lY ? (0, rH.j)(qY) : (0, WH.b)(HY)
      }
      const wQ = jQ()("Store", {
        StoreGift: "gift" === HQ,
        StorePortrait: xQ,
        StoreCompact: KQ
      });
      let dQ = null;
      if ("pack" === FY.kind) {
        const YY = FY.pack,
          QY = vQ.packs.find((QY => QY.pack === YY)),
          bY = "error" === pY.recipient.status ? pY.recipient.error : null,
          lY = null !== hY && void 0 !== hY ? hY : bY;
        dQ = (0, TY.jsx)(UY.b, {
          ref: tY,
          className: "CosmeticShopContainer",
          children: (0, TY.jsx)(mH.b, {
            pack: YY,
            onBack: () => {
              KY(IH)
            },
            onPurchased: () => {
              PQ(YY, null)
            },
            giftCta: QY && (0, TY.jsx)(iH.i, {
              state: "gift" === HQ ? QY.state : "needsRecipient",
              item: YY,
              price: (gQ = YY, "superRank" === gQ ? (0, fQ.v)(Date.now()).price : (0, eH.e)(gQ)),
              busy: AQ,
              onAct: () => {
                hQ(YY)
              },
              onNeedRecipient: () => {
                sY.current ? sY.current.focus() : (KY(IH), SY())
              },
              highlight: zY === YY
            }),
            giftNote: lY && HY(lY),
            recipientInput: (0, TY.jsx)(zH.d, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: HY("socialBar:enterPlayerName"),
              giftRecipient: pY,
              inputRef: sY,
              text: pY.query
            }),
            onBuyForYourself: pY.clear,
            ownedPacks: bQ,
            startAsGift: "gift" === HQ,
            highlightCta: zY === YY
          }, YY)
        })
      }
      var gQ;
      "superRank" === FY.kind && null !== vQ.superRank && (dQ = (0, TY.jsx)(UY.b, {
        ref: tY,
        className: jQ()(wQ, "StoreDetailView"),
        children: (0, TY.jsx)(OH.d, {
          state: vQ.superRank.state,
          daysLeft: vQ.superRankDaysLeft,
          wearer: mQ,
          mode: HQ,
          giftName: DQ,
          busy: AQ,
          highlight: "superRank" === zY,
          purchaseError: hY,
          onBack: () => {
            KY(IH)
          },
          onChooseRecipient: () => {
            KY(IH), SY()
          },
          onAct: () => {
            hQ("superRank")
          }
        })
      }));
      const zQ = null === dQ;
      if (zQ && !NY && IY(!0), !zQ && !NY) return dQ;
      const iQ = (0, TY.jsx)(gH.d, {
        selfName: VY ? qY.getPlayerName() : "",
        giftRecipient: pY,
        suggestionsVersion: null !== (QY = null === dY || void 0 === dY ? void 0 : dY.seq) && void 0 !== QY ? QY : 0,
        pulseSignal: zQ ? LY : 0,
        focusedSignalRef: PY,
        disabled: AQ || !VY
      });
      return (0, TY.jsxs)(TY.Fragment, {
        children: [dQ, (0, TY.jsx)(UY.b, {
          className: wQ,
          style: zQ ? void 0 : sH,
          children: (0, TY.jsxs)("div", {
            ref: WY,
            className: "StoreScroller",
            onScroll: YY => {
              zQ && (MY.current = YY.currentTarget.scrollTop)
            },
            children: [FQ && iQ, !FQ && zQ && (0, TY.jsx)(EY.i, {
              children: (0, TY.jsx)("div", {
                className: jQ()("StoreBarControls", {
                  StoreCompact: KQ
                }),
                children: iQ
              })
            }), dY && (0, TY.jsxs)(cQ.c, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              onClick: () => {
                gY(null)
              },
              children: [(0, TY.jsx)(LH.c, {
                showSignal: dY.seq
              }), jH.c, " ", HY("store:giftSent", {
                name: dY.name
              })]
            }, dY.seq), !dY && hY && (0, TY.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: HY(hY)
            }), CQ && oQ.claimFailed, (0, TY.jsx)(uH.e, {
              layout: vQ,
              hidden: !zQ,
              mountAtOnce: null !== nY.current,
              bundleGift: "gift" === HQ ? {
                recipientName: DQ,
                lookingUp: "pending" === pY.recipient.status,
                busy: AQ,
                onNeedRecipient: SY,
                onSent: YY => {
                  (0, jY.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), rQ({
                    name: YY,
                    cosmetics: pY.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, jH.z)(QQ),
              busy: AQ,
              highlightItem: zY,
              onOpen: function(YY) {
                (0, jY.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: YY
                }), KY((0, GQ.d)(YY))
              },
              onAct: hQ,
              onNeedRecipient: SY,
              dailyDropTile: CQ && oQ.tile,
              rankWearer: mQ,
              portrait: xQ,
              dealBanner: "self" === HQ && null !== JY && (0, TY.jsx)(UH.c, {
                view: JY,
                highlight: zY,
                scrollSignal: uY,
                onScrolledIntoView: () => {
                  OY(0)
                }
              })
            }), oQ.reveal]
          })
        })]
      })
    }));
    var aH = bY(11803),
      XH = bY(5431),
      TH = bY(2974),
      RH = bY(2107),
      SH = bY(1792),
      JH = bY(5114),
      kH = bY(5260),
      Yv = bY(5119),
      Qv = bY(5292),
      bv = bY(5275),
      lv = bY(5358),
      Hv = bY(5314),
      vv = bY(5141),
      qv = bY(5267),
      Bv = bY(4101),
      Vv = bY(2919),
      yv = bY(3002),
      pv = bY(2603),
      Zv = bY(5240),
      fv = bY(5237),
      Cv = bY(3043),
      ov = bY(1305),
      Fv = bY(5363);

    function xv(YY) {
      let {
        friends: QY,
        loading: bY,
        followsLeader: lY,
        showHiddenLocationWarning: HY
      } = YY;
      const {
        t: qY
      } = (0, yY.B)(), {
        userContext: BY
      } = (0, vY.c)();
      return (0, TY.jsxs)(Fv.c, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, TY.jsx)(bv.e, {
          label: (0, TY.jsxs)(TY.Fragment, {
            children: [(0, TY.jsx)(IY.e, {
              name: pv.e
            }), " ", qY("socialBar:friends")]
          }),
          meta: (0, TY.jsxs)(TY.Fragment, {
            children: [(0, TY.jsx)(bv.b, {
              count: QY.length
            }), QY.length >= (0, hQ.d)(BY.getPlayerRanks()) && (0, TY.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: qY("socialBar:limitReached")
            })]
          })
        }), HY && (0, TY.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, TY.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, TY.jsx)(IY.e, {
              name: "info-circle"
            })
          }), (0, TY.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: qY("socialBar:locationIsHidden")
          })]
        }), bY && (0, TY.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, TY.jsx)(sY.d, {})
        }), !bY && 0 === QY.length && (0, TY.jsx)(lv.d, {
          icon: "user-plus",
          children: qY("socialBar:noFriends")
        }), !bY && QY.length > 0 && (0, TY.jsx)("div", {
          className: "PlayerRows",
          children: (0, TY.jsx)(qv.b, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [QY],
            children: QY.map(((YY, bY) => (0, TY.jsx)(Yv.e, {
              playerSocialPreview: YY,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: YY => {
                RH.b.removeFriendFromState(YY)
              },
              zIndex: QY.length - bY,
              children: (0, TY.jsx)(Yv.b, {
                friend: YY,
                followsLeader: lY,
                analyticsSurface: "social_menu"
              })
            }, `${YY.name}_${YY.isError}`)))
          })
        })]
      })
    }
    var Kv = bY(5228);

    function ev(YY) {
      let {
        show: QY
      } = YY;
      return QY ? (0, TY.jsx)(Dv, {}) : null
    }

    function Dv() {
      const {
        t: YY
      } = (0, yY.B)(), {
        followsLeader: QY,
        partyInformation: bY
      } = (0, TH.k)(), {
        loading: HY,
        friends: vY,
        requests: qY,
        invites: BY,
        sameNetwork: VY
      } = (0, RH.k)(), {
        hideSocialLocationFrom: pY
      } = (0, CY.o)(["hideSocialLocationFrom"]), ZY = ov.i && (0, hQ.k)(pY), [fY, oY] = (0, lY.useState)(Cv.i);
      (0, lY.useEffect)((() => {
        (0, Cv.b)()
      }), []);
      const FY = qY.map((YY => YY.name)),
        {
          state: xY,
          recentRequesters: KY
        } = (0, vv.m)(),
        eY = new Map([...("loaded" === xY.status ? xY.recentPlayers : []).map((YY => [YY.preview.name, YY])), ...KY.map((YY => [YY.name, YY]))]);
      return (0, TY.jsx)(UY.b, {
        children: (0, TY.jsxs)("div", {
          className: "SocialMenu",
          children: [(0, TY.jsxs)("div", {
            className: "SocialMenuSide",
            children: [(0, TY.jsxs)(Fv.c, {
              className: "SocialMenuBox SocialMenuParty",
              children: [(0, TY.jsx)(bv.e, {
                label: (0, TY.jsxs)(TY.Fragment, {
                  children: [(0, TY.jsx)(IY.e, {
                    name: "user-group"
                  }), " ", YY("socialBar:party")]
                })
              }), (0, TY.jsx)(JH.b, {}), !(0, Kv.c)() && (0, TY.jsx)(kH.c, {
                title: YY("socialBar:inviteFriendsToParty"),
                players: (0, kH.i)(vY, bY),
                areFriends: !0,
                surface: "party_box",
                shownBeforeMore: 3
              })]
            }), (0, TY.jsxs)(Fv.c, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, TY.jsx)(bv.e, {
                label: (0, TY.jsxs)(TY.Fragment, {
                  children: [(0, TY.jsx)(IY.e, {
                    name: "user-plus"
                  }), " ", YY("socialBar:addFriend")]
                })
              }), (0, TY.jsx)(fv.e, {
                analyticsValue: "social_menu"
              }), (0, TY.jsx)(Zv.e, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), BY.length > 0 && (0, TY.jsxs)(Fv.c, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, TY.jsx)(bv.e, {
                label: (0, TY.jsxs)(TY.Fragment, {
                  children: [(0, TY.jsx)(IY.e, {
                    name: "bell"
                  }), " ", YY("socialBar:invites")]
                }),
                meta: (0, TY.jsx)(bv.b, {
                  count: BY.length
                })
              }), BY.map((QY => (0, TY.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, TY.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, TY.jsx)(Bv.c, {
                    invite: QY
                  })
                }), (0, TY.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, TY.jsx)(Bv.f, {
                    invite: QY
                  })
                }), (0, TY.jsx)(NY.n, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, Vv.i)(QY)
                  },
                  analyticsClick: (0, Vv.k)(QY, !0, "social_menu"),
                  children: "playRequest" === QY.destination.kind ? YY("general:accept") : YY("general:join")
                }), (0, TY.jsx)(SH.g, {
                  tooltipInner: (0, TY.jsx)(TY.Fragment, {
                    children: YY("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, TY.jsx)(NY.g, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === fY || void 0 === fY ? void 0 : fY.kind) && fY.inviteId === QY.id,
                    onClick: () => {
                      RH.b.declineInvite(QY.id)
                    },
                    analyticsClick: (0, Vv.k)(QY, !1, "social_menu"),
                    children: (0, TY.jsx)(IY.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, QY.id)))]
            }), (0, TY.jsxs)(Fv.c, {
              className: "SocialMenuBox SocialMenuRequests",
              children: [(0, TY.jsx)(bv.e, {
                label: (0, TY.jsxs)(TY.Fragment, {
                  children: [(0, TY.jsx)(IY.e, {
                    name: pv.g
                  }), " ", YY("socialBar:requests")]
                }),
                meta: (0, TY.jsxs)(TY.Fragment, {
                  children: [(0, TY.jsx)(bv.b, {
                    count: qY.length
                  }), qY.length === hQ.q && (0, TY.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: YY("socialBar:limitReached")
                  })]
                })
              }), HY && (0, TY.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, TY.jsx)(sY.d, {})
              }), !HY && 0 === qY.length && (0, TY.jsx)(lv.d, {
                icon: "user-check",
                children: YY("socialBar:noFriendRequests")
              }), !HY && qY.length > 0 && (0, TY.jsx)("div", {
                className: "PlayerRows",
                children: (0, TY.jsx)(qv.b, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [qY],
                  children: qY.map(((QY, bY) => {
                    const lY = eY.get(QY.name);
                    return (0, TY.jsxs)(Yv.e, {
                      playerSocialPreview: QY,
                      zIndex: qY.length - bY,
                      padDefaultFocus: (0, Cv.f)(fY, QY.name, bY),
                      status: lY && (0, TY.jsx)(Hv.d, {
                        gameNameWithVariation: lY.gameNameWithVariation,
                        isPrivateLobby: lY.isPrivateLobby
                      }),
                      children: [(0, TY.jsx)(SH.g, {
                        tooltipInner: (0, TY.jsx)(TY.Fragment, {
                          children: YY("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, TY.jsx)(NY.e, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            oY((0, Cv.e)(FY, bY)), (0, yv.g)(QY.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, TY.jsx)(IY.e, {
                            name: "check"
                          })
                        })
                      }), (0, TY.jsx)(SH.g, {
                        tooltipInner: (0, TY.jsx)(TY.Fragment, {
                          children: YY("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, TY.jsx)(NY.g, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            oY((0, Cv.e)(FY, bY)), (0, yv.g)(QY.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, TY.jsx)(IY.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${QY.name}_${QY.isError}`)
                  }))
                })
              })]
            }), (0, TY.jsx)(Hv.i, {}), ov.i && !HY && VY.length > 0 && (0, TY.jsxs)(Fv.c, {
              className: "SocialMenuBox SocialMenuSameNetwork",
              children: [(0, TY.jsx)(bv.e, {
                label: (0, TY.jsxs)(TY.Fragment, {
                  children: [(0, TY.jsx)(IY.e, {
                    name: "wifi"
                  }), " ", YY("socialBar:sameNetwork")]
                }),
                meta: (0, TY.jsx)(bv.b, {
                  count: VY.length
                })
              }), (0, TY.jsx)(Qv.c, {
                players: VY,
                friends: vY,
                followsLeader: QY
              })]
            })]
          }), (0, TY.jsx)("div", {
            className: "SocialMenuSide",
            children: (0, TY.jsx)(xv, {
              friends: vY,
              loading: HY,
              followsLeader: QY,
              showHiddenLocationWarning: ZY
            })
          })]
        })
      })
    }
    var Gv = bY(4944),
      Av = bY(3047),
      Lv = bY(5068),
      mv = bY(38576),
      Pv = bY(38588),
      rv = bY(1233),
      jv = bY(4911),
      cv = bY(38583);

    function hv(YY) {
      let {
        view: QY,
        claiming: bY
      } = YY;
      const {
        t: lY
      } = (0, yY.B)(), {
        userContext: HY
      } = (0, vY.c)(), {
        config: qY,
        state: BY,
        tier: VY,
        xpIntoTier: pY,
        xpForNextTier: ZY,
        placeholder: fY
      } = QY, CY = Date.now(), oY = (0, Lv.k)(QY, CY), FY = VY >= qY.tierCount, xY = !fY && oY && !FY && ZY > 0, KY = ZY > 0 && !FY ? Math.min(100, pY / ZY * 100) : 100, eY = (0, Lv.h)(QY, CY);
      return (0, TY.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, TY.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, TY.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, TY.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: lY("seasonPass:titleSeason", {
                season: (0, Wl.E)(lY, BY.seasonId)
              })
            }), (0, TY.jsx)(SH.d, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, TY.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, TY.jsx)("li", {
                  children: lY("seasonPass:infoEarnXp", {
                    xp: Pv.b
                  })
                }), (0, TY.jsx)("li", {
                  children: lY("seasonPass:infoTiers", {
                    xp: qY.xpPerTier,
                    tiers: qY.tierCount
                  })
                }), (0, TY.jsx)("li", {
                  children: lY("seasonPass:infoTracks")
                }), (0, TY.jsx)("li", {
                  children: lY("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, TY.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, TY.jsx)(IY.e, {
              name: "hourglass"
            }), " ", oY ? lY("seasonPass:endsIn", {
              time: (0, jv.d)((QY.endsAtMs - CY) / 6e4)
            }) : (0, Wl.c)(QY.claimEndsAtMs, lY, CY)]
          })]
        }), (0, TY.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, TY.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, TY.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: lY("seasonPass:tier"),
              "aria-label": fY ? void 0 : `${lY("seasonPass:tier")} ${VY}`,
              children: !fY && VY
            }), (0, TY.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": fY ? void 0 : Math.round(KY),
              "aria-busy": fY,
              children: [(0, TY.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${KY}%`
                }
              }), (0, TY.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!fY && FY && lY("seasonPass:passComplete"), xY && lY("seasonPass:xpProgress", {
                  xp: pY,
                  xpForNextTier: ZY
                })]
              })]
            }), xY && (0, TY.jsxs)(TY.Fragment, {
              children: [(0, TY.jsx)(IY.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, TY.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: VY + 1
              })]
            })]
          }), (0, TY.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [oY && !FY && eY && (0, TY.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, TY.jsx)(IY.e, {
                name: "angles-up"
              }), " ", lY("seasonPass:xpBoostActive", {
                multiplier: eY.multiplier,
                time: (0, jv.d)(Math.ceil((eY.endsAtMs - CY) / 6e4))
              })]
            }), oY && !FY && !eY && (0, TY.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: lY("seasonPass:playToEarn")
            }), HY.type === rv.b.ANONYMOUS && (0, TY.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: lY("seasonPass:logInToKeep")
            })]
          })]
        }), (0, TY.jsx)(cv.b, {
          count: QY.claimable.length,
          claiming: bY
        })]
      })
    }
    var wv = bY(4960),
      dv = bY(4823),
      gv = bY(38596),
      zv = bY(38612),
      iv = bY(4120),
      uv = bY(38608);

    function Ov(YY) {
      let {
        view: QY
      } = YY;
      const {
        t: bY,
        selectedLanguage: HY
      } = (0, yY.B)(), {
        config: vY,
        state: qY
      } = QY, BY = vY.tierCount, VY = (0, Lv.k)(QY) ? (0, Gv.h)(vY, qY.xp, BY) : null, [pY, ZY] = (0, lY.useState)(null), fY = (0, lY.useRef)(!0);
      if ((0, lY.useEffect)((() => (fY.current = !0, () => {
          fY.current = !1
        })), []), null === VY && null === pY) return null;
      return (0, TY.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, TY.jsx)(SH.g, {
          tooltipInner: (0, TY.jsx)("div", {
            className: "CircleInfoTooltip",
            children: bY(qY.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, TY.jsx)(NY.n, {
            loading: null !== pY,
            onClick: () => {
              null !== VY && null === pY && (async YY => {
                const QY = (0, Gv.g)(vY, {
                  tier: BY,
                  track: qY.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, uv.c)(bY, HY.code, QY, BY, YY)) return;
                ZY(YY);
                const lY = await (0, uv.f)(BY, YY);
                fY.current && ZY(null), null !== lY && kb.j.showMessage({
                  translationKey: lY
                })
              })(VY)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${BY}:${VY}`
            },
            children: (0, TY.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [bY("seasonPass:unlockAll"), (0, TY.jsx)("span", {
                children: "\xb7"
              }), (0, TY.jsx)(iv.c, {
                amount: null !== VY && void 0 !== VY ? VY : pY
              })]
            })
          })
        })
      })
    }
    var Wv = bY(38620),
      tv = bY(1921),
      Ev = bY(38055),
      Uv = bY(6856),
      Nv = bY(38624),
      Iv = bY(38631);

    function sv(YY) {
      var QY, bY;
      let {
        view: HY,
        claimingKeys: qY,
        hyperWaitingCount: BY,
        onClaim: VY,
        hidden: pY = !1
      } = YY;
      const {
        t: ZY
      } = (0, yY.B)(), fY = (0, lY.useRef)(null), CY = (0, lY.useRef)(null);
      (0, tv.d)(CY);
      const {
        config: oY,
        tier: FY,
        xpIntoTier: xY,
        xpForNextTier: KY,
        state: eY
      } = HY, DY = (0, vY.c)().userContext.getOwnedCosmeticPacks(), GY = (0, Lv.k)(HY), AY = (0, zv.j)(eY.hasHyperRank, GY), LY = (0, lY.useRef)(!1);
      (0, lY.useLayoutEffect)((() => {
        HY.placeholder || (LY.current = !1)
      }), [HY.placeholder]);
      const mY = null !== (QY = null === (bY = HY.claimable[0]) || void 0 === bY ? void 0 : bY.tier) && void 0 !== QY ? QY : Math.min(FY + 1, oY.tierCount),
        {
          drawn: PY,
          allDrawn: rY,
          show: jY,
          showAll: cY
        } = (0, Uv.l)(oY.tierCount, nv, pY),
        hY = (0, lY.useRef)(null);
      (0, lY.useLayoutEffect)((() => {
        const YY = fY.current;
        if (!LY.current) {
          const QY = YY.querySelector(`[data-tier="${mY}"]`).getBoundingClientRect(),
            bY = YY.getBoundingClientRect();
          YY.scrollLeft += QY.left - bY.left - .3 * YY.clientWidth, YY.scrollTop += QY.top - bY.top - .3 * YY.clientHeight, hY.current = {
            left: YY.scrollLeft,
            top: YY.scrollTop
          }
        }
        rY || jY((0, Uv.e)(YY, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [mY, HY.placeholder]), (0, lY.useLayoutEffect)((() => {
        if (rY) return;
        const YY = fY.current;
        return (0, Uv.h)(YY, (() => {
          jY((0, Uv.e)(YY, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [rY, jY]), (0, Ev.d)(fY, {
        onWheel: () => {
          LY.current = !0
        }
      });
      const wY = KY > 0 ? xY / KY : 1;
      return (0, TY.jsxs)("div", {
        className: jQ()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !eY.hasHyperRank
        }),
        style: pY ? Nv.e : void 0,
        children: [(0, TY.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, TY.jsxs)("div", {
            className: jQ()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !eY.hasHyperRank || AY
            }),
            ref: CY,
            children: [(0, TY.jsx)(dv.c, {
              track: "hyper",
              name: ZY("seasonPass:hyperTrack"),
              locked: !eY.hasHyperRank
            }), (0, TY.jsx)(zv.c, {
              waitingCount: BY,
              hasHyperRank: eY.hasHyperRank,
              accruing: GY
            })]
          }), (0, TY.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, TY.jsx)(dv.c, {
              track: "free",
              name: ZY("seasonPass:freeTrack")
            })
          })]
        }), (0, TY.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: fY,
          onPointerDown: () => {
            LY.current = !0
          },
          onScroll: YY => {
            const QY = hY.current,
              {
                scrollLeft: bY,
                scrollTop: lY
              } = YY.currentTarget;
            rY || (null === QY || void 0 === QY ? void 0 : QY.left) === bY && QY.top === lY || cY()
          },
          children: (0, TY.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [oY.tiers.map((YY => {
              const QY = YY.tier,
                bY = function(YY, QY, bY) {
                  if (YY <= QY) return "reached";
                  return bY && YY === QY + 1 ? "earning" : "locked"
                }(QY, FY, GY),
                lY = "earning" === bY,
                vY = QY === oY.tierCount,
                BY = (0, Iv.b)(QY, FY, oY.tierCount, GY, wY);
              return (0, TY.jsx)(Mv, {
                tierRewards: YY,
                final: vY,
                drawTiles: vY || QY >= PY.from && QY <= PY.to,
                nodeState: bY,
                roadFillLeft: BY.left,
                roadFillRight: BY.right,
                progress: lY ? wY : 0,
                freeState: HY.tileState({
                  tier: QY,
                  track: "free"
                }),
                hyperState: HY.tileState({
                  tier: QY,
                  track: "hyper"
                }),
                freeClaiming: qY.has((0, Lv.p)({
                  tier: QY,
                  track: "free"
                })),
                hyperClaiming: qY.has((0, Lv.p)({
                  tier: QY,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Wl.h)(oY, {
                  tier: QY,
                  track: "free"
                }, DY),
                hyperOwnedSuperGems: (0, Wl.h)(oY, {
                  tier: QY,
                  track: "hyper"
                }, DY),
                hasHyperRank: eY.hasHyperRank,
                onClaim: VY
              }, QY)
            })), !HY.placeholder && (0, TY.jsx)(Ov, {
              view: HY
            })]
          })
        })]
      })
    }
    const nv = 2;
    const Mv = (0, lY.memo)((function(YY) {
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
      return (0, TY.jsxs)("div", {
        className: jQ()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: bY
        }),
        "data-tier": xY,
        children: [(0, TY.jsx)(Tv, {
          tier: xY,
          track: "hyper",
          reward: lY ? QY.hyper : null,
          tileState: yY,
          claiming: ZY,
          ownedSuperGems: CY,
          hyperMark: Xv(oY, yY),
          final: bY,
          onClaim: FY
        }), (0, TY.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, TY.jsx)(av, {
            side: "left",
            fill: vY
          }), (0, TY.jsx)(av, {
            side: "right",
            fill: qY
          }), (0, TY.jsx)(Wv.c, {
            tier: xY,
            state: HY,
            progress: BY
          })]
        }), (0, TY.jsx)(Tv, {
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

    function av(YY) {
      let {
        side: QY,
        fill: bY
      } = YY;
      return (0, TY.jsx)("span", {
        className: jQ()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === QY,
          SeasonPassTrackRoadRight: "right" === QY,
          SeasonPassTrackRoadFilled: bY >= 1
        }),
        children: bY > 0 && bY < 1 && (0, TY.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": bY
          }
        })
      })
    }

    function Xv(YY, QY) {
      return YY ? null : "claimed" === QY ? "bolt" : "padlock"
    }

    function Tv(YY) {
      let {
        tier: QY,
        track: bY,
        reward: lY,
        tileState: HY,
        claiming: vY,
        ownedSuperGems: qY,
        hyperMark: BY,
        final: VY,
        onClaim: pY
      } = YY;
      const {
        t: ZY
      } = (0, yY.B)();
      return lY ? (0, TY.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${bY}`,
        children: (0, TY.jsx)(wv.e, {
          reward: lY,
          tileState: HY,
          track: bY,
          size: "large",
          onClaim: () => {
            pY({
              tier: QY,
              track: bY
            })
          },
          claiming: vY,
          hyperMark: BY,
          ownedSuperGems: qY,
          onPreview: () => {
            (0, gv.k)(lY, {
              tier: QY,
              track: bY
            })
          },
          children: VY && (0, TY.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: ZY("seasonPass:finalReward")
          })
        })
      }) : (0, TY.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${bY}`
      })
    }
    var Rv = bY(5083),
      Sv = bY(38640),
      Jv = bY(38652);

    function kv(YY) {
      let {
        show: QY
      } = YY;
      const {
        keys: bY,
        shownKey: lY
      } = (0, Nv.f)(QY);
      return (0, EY.q)(QY), (0, TY.jsx)(TY.Fragment, {
        children: bY.map((YY => (0, TY.jsx)(Yq, {
          show: YY === lY
        }, YY)))
      })
    }

    function Yq(YY) {
      let {
        show: QY
      } = YY;
      const {
        t: bY
      } = (0, yY.B)(), HY = (0, tl.f)();
      (0, lY.useEffect)((() => QY ? gv.f : void 0), [QY]);
      const [qY, BY] = (0, Av.i)((YY => {
        (0, jY.reportAnalyticsClick)({
          id: "season_pass.open",
          value: YY
        })
      })), {
        userContext: VY
      } = (0, vY.c)(), pY = "loaded" === HY.status ? HY.view : "noSeason" === HY.status ? null : (0, mv.d)(VY.getPlayerRanks().includes("hyper"));
      return (0, TY.jsxs)(UY.b, {
        className: "SeasonPassScreen",
        style: QY ? void 0 : Nv.e,
        bleed: !0,
        children: [null === pY && "loading" === HY.status && (0, TY.jsx)(sY.d, {}), null === pY && "error" === HY.status && (0, TY.jsx)(Qq, {}), "noSeason" === HY.status && (0, TY.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, TY.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Wl.g)(bY)
          })
        }), null !== pY && (0, TY.jsx)(lq, {
          show: QY,
          view: pY,
          claimingKeys: "loaded" === HY.status ? HY.claimingKeys : bq,
          loadFailed: "error" === HY.status,
          tab: qY,
          onTabChange: BY
        })]
      })
    }

    function Qq() {
      const {
        t: YY
      } = (0, yY.B)();
      return (0, TY.jsx)(Jv.e, {
        message: YY("seasonPass:errorLoad"),
        onRetry: () => {
          tl.d.retry()
        }
      })
    }
    const bq = new Set;

    function lq(YY) {
      let {
        show: QY,
        view: bY,
        claimingKeys: HY,
        loadFailed: vY,
        tab: qY,
        onTabChange: BY
      } = YY;
      const {
        t: VY
      } = (0, yY.B)(), pY = bY.config.gifting, ZY = null !== pY && "gifting" === qY, fY = bY.config.tiers.filter((YY => "needsHyper" === bY.tileState({
        tier: YY.tier,
        track: "hyper"
      }))).length, CY = HY.size > 0, oY = (0, Rv.x)(), FY = (0, lY.useRef)({
        view: bY,
        itemsEnabled: oY
      });
      FY.current = {
        view: bY,
        itemsEnabled: oY
      };
      const xY = (0, lY.useCallback)((YY => {
          const {
            view: QY,
            itemsEnabled: bY
          } = FY.current, lY = (0, Gv.g)(QY.config, YY);
          null !== lY && (0, Lv.m)(lY, QY, bY) ? (0, gv.k)(lY, YY) : function(YY) {
            tl.d.claim(YY).catch((YY => {
              console.error("Failed to claim season pass reward", YY)
            }))
          }(YY)
        }), []),
        {
          keys: KY,
          shownKey: eY
        } = (0, Nv.f)(!ZY && !vY);
      return (0, TY.jsxs)("div", {
        className: jQ()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: ZY,
          SeasonPassScreenPlaceholder: bY.placeholder
        }),
        children: [(0, TY.jsx)(hv, {
          view: bY,
          claiming: CY
        }), QY && null !== pY && (0, TY.jsx)(hl.c, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: VY("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: VY("seasonPass:giftingTab")
          }],
          value: qY,
          ariaLabel: VY("seasonPass:title"),
          onChange: BY,
          swipeable: !0
        }), ZY && (0, TY.jsx)(Sv.b, {
          seasonId: bY.state.seasonId,
          config: pY,
          accruing: (0, Lv.k)(bY)
        }, bY.state.seasonId), !ZY && vY && (0, TY.jsx)(Qq, {}), KY.map((YY => {
          const vY = !QY || YY !== eY;
          return (0, TY.jsxs)(lY.Fragment, {
            children: [(0, TY.jsx)(sv, {
              view: bY,
              claimingKeys: HY,
              hyperWaitingCount: fY,
              onClaim: xY,
              hidden: vY
            }), (0, TY.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: vY ? Nv.e : void 0,
              children: [(0, TY.jsx)(cv.b, {
                count: bY.claimable.length,
                claiming: CY
              }), (0, TY.jsx)(zv.c, {
                waitingCount: fY,
                hasHyperRank: bY.state.hasHyperRank,
                accruing: (0, Lv.k)(bY)
              })]
            })]
          }, YY)
        }))]
      })
    }
    var Hq = bY(38417),
      vq = bY(4485),
      qq = bY(2503);

    function Bq() {
      return (0, TY.jsx)(vq.e, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }

    function Vq(YY) {
      let {
        wallet: QY,
        bar: bY,
        page: HY,
        tabs: qY
      } = YY;
      const {
        userContext: BY,
        isUserContextUpdating: VY
      } = (0, vY.c)(), yY = (0, lY.useRef)(null), pY = (0, lY.useRef)(null), ZY = (0, lY.useRef)(null), fY = (0, lY.useRef)(null), [CY, oY] = (0, lY.useState)(0);
      return (0, lY.useLayoutEffect)((() => {
        const YY = yY.current,
          QY = () => {
            YY.style.minWidth = "";
            const QY = HY.firstElementChild,
              bY = HY.lastElementChild,
              lY = null !== QY && null !== bY ? bY.getBoundingClientRect().right - QY.getBoundingClientRect().left : 0;
            let vY = YY.getBoundingClientRect().width + Math.max(0, HY.getBoundingClientRect().width - lY),
              qY = 0,
              BY = 0;
            const VY = fY.current;
            let yY = {
              least: 0,
              full: 0
            };
            if (null !== VY) {
              VY.style.maxWidth = "5rem";
              const YY = VY.getBoundingClientRect().width;
              VY.style.maxWidth = "", yY = {
                least: YY,
                full: VY.getBoundingClientRect().width
              }
            }
            for (const YY of [pY.current, ZY.current, VY]) {
              if (null !== YY) {
                let QY = YY.getBoundingClientRect().width;
                if (YY === VY && (QY = Math.max(yY.least, Math.min(yY.full, vY)), VY.style.maxWidth = `${QY}px`), vY -= QY, vY < -.5) break;
                qY += QY
              }
              BY++
            }
            YY.style.minWidth = `${qY}px`, oY(BY)
          };
        QY();
        const lY = new ResizeObserver(QY);
        for (const HY of [bY, qY, pY.current, ZY.current, fY.current]) null !== HY && lY.observe(HY);
        return () => {
          lY.disconnect()
        }
      }), [QY, bY, HY, qY, VY]), (0, TY.jsxs)("div", {
        ref: yY,
        className: "MenuBarPlayer",
        children: [(0, TY.jsx)("div", {
          ref: ZY,
          className: jQ()("MenuBarPlayerPicture", {
            MenuBarPlayerPartHidden: CY < 2
          }),
          children: (0, TY.jsx)(Il.e, {
            cosmetics: BY.getPlayerCosmetics()
          })
        }), !VY && (0, TY.jsx)("div", {
          ref: fY,
          className: jQ()("MenuBarPlayerName", {
            MenuBarPlayerPartHidden: CY < 3
          }),
          children: (0, TY.jsx)(qq.b, {
            text: BY.getPlayerNameWithRanks()
          })
        }), QY && (0, TY.jsx)("div", {
          ref: pY,
          className: jQ()("MenuBarPlayerWallet", {
            MenuBarPlayerPartHidden: CY < 1
          }),
          children: (0, TY.jsx)(Bq, {})
        })]
      })
    }
    var yq = bY(4044),
      pq = bY(38660),
      Zq = bY(38662),
      fq = bY(5672),
      Cq = bY(38665),
      oq = bY(1408);
    const Fq = (0, lY.lazy)((() => Promise.all([bY.e(142), bY.e(251), bY.e(244)]).then((() => bY(41867))).then((YY => ({
      default: YY.CodeEditor
    })))));

    function xq() {
      oY.c.openPage(KY.n.WORLD_CODE)
    }

    function Kq() {
      null === oY.c.topDialog() ? oY.c.close() : oY.c.closePage(KY.n.WORLD_CODE)
    }
    const eq = (0, lY.memo)((function(YY) {
        let {
          show: QY
        } = YY;
        const {
          gameState: bY
        } = (0, CY.o)(["gameState"]);
        return "inGame" === bY && (0, TY.jsx)(lY.Suspense, {
          fallback: null,
          children: (0, TY.jsx)(Fq, {
            show: QY,
            onOpen: xq,
            onClose: Kq,
            isLobbyCode: !0
          })
        })
      })),
      Dq = (0, il.c)() ? (0, lY.lazy)((() => Promise.all([bY.e(303), bY.e(334), bY.e(302), bY.e(314), bY.e(337), bY.e(335), bY.e(333)]).then((() => bY(43525))))) : null,
      Gq = (0, lY.memo)((function() {
        const {
          t: YY
        } = (0, yY.B)(), {
          gameState: QY,
          crosshairGameView: bY,
          everythingMenuOverLoadingScreen: qY,
          worldPanelHud: BY
        } = (0, CY.o)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), pY = (0, oY.h)(), ZY = (0, oq.c)(pY), fY = (0, FY.w)(ZY), xY = (0, FY.l)(ZY), eY = (0, FY.j)(pY), GY = "inGame" === QY, {
          userContext: AY
        } = (0, vY.c)(), LY = (0, LQ.usePurchasesAllowed)(), [mY, PY] = (0, lY.useState)(null), rY = (0, lY.useRef)(null);
        (0, lY.useEffect)((() => {
          fY === KY.n.CUSTOMISATION && (0, jY.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, yq.e)()
          })
        }), [fY]), (0, lY.useEffect)((() => {
          !eY && CY.d.get("everythingMenuOverLoadingScreen") && CY.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [eY]);
        const cY = fY === KY.n.SHOP,
          hY = (0, lY.useRef)(null),
          wY = (0, lY.useCallback)((() => null !== hY.current && (0, aH.i)(hY.current)), []);
        (0, lY.useEffect)((() => oY.c.registerStepBack(wY)), [wY]);
        const dY = eY && !bY && null === (0, FY.C)(pY),
          gY = !(0, VY.isMobileApp)() && (0, fq.o)() && (0, ml.e)(AY.getPlayerRanks()),
          zY = gY && dY && fY !== KY.n.COSMETIC_SHOP && fY !== KY.n.WORLD_CODE,
          iY = !GY,
          uY = dY && iY;
        let OY = iY || fY === KY.w ? "1" : "0.85";
        null !== BY && (OY = "0"), (0, lY.useLayoutEffect)((() => {
          if (uY) return CY.d.set({
            menuCoversPage: !0
          }), () => {
            CY.d.set({
              menuCoversPage: !1
            })
          }
        }), [uY]), (0, Zq.d)("EverythingMenuShown", dY), (0, Zq.d)("EverythingMenuCoversPage", uY);
        const WY = (0, lY.useRef)(null),
          tY = dY && GY;
        (0, pq.g)(WY, tY && xY, ".PauseMenuLeave", "leave"), (0, pq.g)(WY, tY, ".EverythingMenuBody", "menu");
        const UY = null !== fY && !cY,
          [IY, sY] = (0, lY.useState)(null),
          [nY, MY] = (0, lY.useState)(null),
          aY = (0, lY.useMemo)((() => ({
            page: IY,
            tabs: nY,
            body: hY
          })), [IY, nY]),
          [XY, RY] = (0, lY.useState)(null),
          [SY, JY] = (0, lY.useState)(0),
          kY = SY > 0,
          [YQ, QQ] = (0, lY.useState)(0),
          bQ = YQ > 0,
          lQ = (0, TY.jsx)("div", {
            className: jQ()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== mY,
              EverythingMenuCloseButtonInBar: UY
            }),
            onClick: () => {
              oY.c.back()
            },
            children: (0, TY.jsx)(NY.j, {
              className: "EverythingMenuCloseButton",
              padBack: null === mY
            })
          });
        return (0, TY.jsx)(Gl.b, {
          showing: eY,
          globallyUniqueKey: Ol.e,
          alwaysMountChildren: !0,
          keepsMovement: cY,
          doGameplayStartStopOnShow: GY && fY !== KY.n.WORLD_CODE,
          children: (0, TY.jsx)(Ll.e, {
            className: jQ()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: qY,
              EverythingMenuWorldTouchControl: "touchControls" === BY
            }),
            show: dY,
            children: (0, TY.jsx)(Al.c, {
              close: () => {
                oY.c.back()
              },
              escDoesExit: fY !== KY.n.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== mY ? rl.d : void 0,
              closeOnPressBackground: rl.h,
              children: (0, TY.jsxs)("div", {
                className: jQ()("EverythingMenu", {
                  EverythingMenuWithBar: UY && !bQ,
                  EverythingMenuWithAd: zY
                }),
                ref: WY,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": OY
                },
                children: [(null !== fY && !UY || xY && !GY) && null === mY && lQ, null !== fY && null !== mY && (0, HY.createPortal)(lQ, mY), (0, TY.jsx)("div", {
                  ref: hY,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: (0, TY.jsx)(EY.m.Provider, {
                    value: aY,
                    children: (0, TY.jsx)(EY.f.Provider, {
                      value: JY,
                      children: (0, TY.jsxs)(EY.b.Provider, {
                        value: QQ,
                        children: [pY.some((YY => "pause" === YY.kind)) && (0, TY.jsx)(FH, {
                          show: xY
                        }), (0, TY.jsx)(el, {
                          show: fY === KY.n.SETTINGS
                        }), (0, TY.jsx)(Dl.e, {
                          show: fY === KY.n.CUSTOMISATION
                        }), (0, TY.jsx)(Hq.e.Provider, {
                          value: PY,
                          children: (0, TY.jsx)(lY.Suspense, {
                            fallback: null,
                            children: (0, TY.jsx)(Pl.d, {
                              show: cY
                            })
                          })
                        }), (0, TY.jsx)(gl, {
                          show: fY === KY.n.LOBBY_LEADERBOARD
                        }), LY && (0, TY.jsx)(MH, {
                          show: fY === KY.n.COSMETIC_SHOP
                        }), !LY && (0, TY.jsx)(tH.d, {
                          show: fY === KY.n.COSMETIC_SHOP
                        }), (0, TY.jsx)(ev, {
                          show: fY === KY.n.SOCIAL
                        }), (0, TY.jsx)(kv, {
                          show: fY === KY.n.SEASON_PASS
                        }), (0, TY.jsx)(eq, {
                          show: fY === KY.n.WORLD_CODE
                        }), Dq && fY === KY.w && (0, TY.jsx)(lY.Suspense, {
                          fallback: null,
                          children: (0, TY.jsx)(Dq, {})
                        })]
                      })
                    })
                  })
                }), UY && (0, TY.jsxs)("div", {
                  className: jQ()("EverythingMenuBar", {
                    EverythingMenuBarWithPlayer: kY,
                    EverythingMenuBarCornerOnly: bQ
                  }),
                  ref: RY,
                  "data-taps-while-playing": "touchControls" === BY ? "" : void 0,
                  children: [(0, TY.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [kY && eY && null !== XY && null !== IY && null !== nY && (0, TY.jsx)(Vq, {
                      wallet: LY,
                      bar: XY,
                      page: IY,
                      tabs: nY
                    }), (0, TY.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: sY
                    })]
                  }), (0, TY.jsx)("div", {
                    className: "EverythingMenuBarTabs",
                    ref: MY
                  }), (0, TY.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!GY && (0, DY.isDiscordClient)() && (0, TY.jsx)(NY.R, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, UQ.q)()
                      },
                      children: YY("settingsMenu:exitGame")
                    }), !kY && eY && LY && (0, TY.jsx)(Bq, {}), null === mY && lQ]
                  })]
                }), (0, TY.jsx)(lY.Suspense, {
                  fallback: null,
                  children: (0, TY.jsx)(Cq.g, {})
                }), gY && (0, TY.jsx)(Ll.e, {
                  ref: rY,
                  className: jQ()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: cY
                  }),
                  show: zY,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, TY.jsx)(XH.d, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: rY
                    },
                    showing: zY,
                    verticalAlign: "center",
                    horizontalAlign: cY ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  38457: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => oY,
      h: () => pY,
      i: () => ZY,
      j: () => yY,
      n: () => FY,
      q: () => CY,
      u: () => fY,
      x: () => xY
    });
    var lY = bY(722),
      HY = bY(769),
      vY = bY(3148),
      qY = bY(38465),
      BY = bY(6121);
    const VY = 420,
      yY = 200,
      pY = .146,
      ZY = 16;

    function fY(YY, QY) {
      const bY = (YY - 2 * ZY) / BY.b,
        lY = Math.floor(Math.min(QY, VY, bY));
      return lY >= yY ? lY : 0
    }

    function CY(YY, QY) {
      const bY = YY.slice(-lY.b.length),
        HY = new Uint32Array(lY.b.length);
      for (let qY = 0; qY < lY.b.length; qY++) {
        var vY;
        const YY = null !== (vY = bY[qY]) && void 0 !== vY ? vY : null,
          lY = null === YY ? void 0 : QY(YY.name);
        void 0 !== lY && (HY[qY] = lY | KY(YY) << 16)
      }
      return HY
    }
    const oY = 15;

    function FY(YY) {
      return YY.some((YY => YY >>> 16 > 0))
    }

    function xY(YY) {
      return HY.q.some((QY => {
        var bY, lY;
        const HY = YY[QY],
          BY = void 0 === HY || null === (bY = (0, vY.k)(QY, HY)) || void 0 === bY ? void 0 : bY.attachments;
        return null !== (lY = null === BY || void 0 === BY ? void 0 : BY.some((YY => {
          var QY;
          return void 0 !== YY.animation || void 0 !== (0, qY.b)(null !== (QY = YY.texture) && void 0 !== QY ? QY : YY.modelGlb)
        }))) && void 0 !== lY && lY
      }))
    }

    function KY(YY) {
      var QY, bY;
      const lY = null === YY || void 0 === YY || null === (QY = YY.attributes) || void 0 === QY || null === (bY = QY.customAttributes) || void 0 === bY ? void 0 : bY.enchantmentTier,
        HY = "string" === typeof lY ? /^Tier ([1-5])$/.exec(lY) : null;
      return null === HY ? 0 : Number(HY[1])
    }
  },
  11835: (YY, QY, bY) => {
    function lY(YY) {
      return !(!YY.lobbyLeaderboardInfo && !YY.lobbyManage)
    }
    bY.d(QY, {
      c: () => lY
    })
  },
  38467: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY
    });
    var lY = bY(753),
      HY = bY(2596),
      vY = bY(4158),
      qY = bY(4103);

    function BY() {
      const {
        requestedGameNameWithVariation: YY,
        gameNameWithVariation: QY,
        lobbyName: bY
      } = (0, HY.k)("connectedGame"), BY = (0, qY.e)(YY, bY, !1), VY = (0, vY.k)("customVariationTitle") || (0, lY.w)(QY || YY || "");
      return null !== BY && VY ? `${BY} ${VY}` : BY
    }
  },
  38662: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(64);

    function HY(YY, QY) {
      (0, lY.useLayoutEffect)((() => {
        if (!QY) return;
        const bY = document.documentElement.classList;
        return bY.add(YY), () => {
          bY.remove(YY)
        }
      }), [YY, QY])
    }
  },
  38465: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    var lY = bY(139);
    const HY = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function vY(YY) {
      return (0, lY.e)(HY, YY)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);