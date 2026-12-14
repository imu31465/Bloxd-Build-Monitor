export const id = 246;
export const ids = [246];
export const modules = {
  38600: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      LegacyEverythingMenu: () => rO
    });
    var Zp = gp(64),
      Tp = gp(79),
      zp = gp(18),
      Op = gp(1954),
      Dp = gp(1614),
      ap = gp(1977),
      Bp = gp(38201),
      Ip = gp(6654),
      lp = gp(1521),
      bp = gp(848),
      jp = gp(1803),
      qp = gp(6177),
      Cp = gp(432),
      ip = gp(6254),
      Up = gp(38207),
      rp = gp(1396),
      dp = gp.n(rp),
      Vp = gp(1875),
      vp = gp(2823),
      Sp = gp(1432),
      Rp = gp(1620);

    function Fp(pp) {
      return !!pp.iconElement || !!pp.faIcon
    }

    function Ap(pp) {
      let {
        items: op,
        link: gp,
        onClick: Zp,
        selectedItemId: Tp,
        className: zp,
        padStartsOnTab: Dp = !0
      } = pp;
      const {
        t: ap
      } = (0, lp.D)(), Bp = (0, Sp.i)(), Ip = [];
      for (const Op of op) {
        var bp;
        const pp = Ip[Ip.length - 1];
        var jp;
        if (pp && pp.title === (null !== (bp = Op.section) && void 0 !== bp ? bp : null)) pp.items.push(Op);
        else Ip.push({
          title: null !== (jp = Op.section) && void 0 !== jp ? jp : null,
          items: [Op]
        })
      }
      const qp = Bp && op.every(Fp);
      return (0, Rp.jsxs)("div", {
        className: dp()("LegacyMenuSideBarBody", zp),
        "data-pad-tabs": "2",
        children: [Ip.map(((pp, op) => {
          var gp;
          return (0, Rp.jsxs)("div", {
            className: "MenuSideBarSection",
            children: [pp.title && (0, Rp.jsx)("div", {
              className: "MenuSideBarSectionTitle",
              children: ap(pp.title)
            }), pp.items.map((pp => {
              var op;
              const gp = Fp(pp);
              return (0, Rp.jsxs)("div", {
                "data-pad-tab": !0,
                "data-menu-tab": pp.id,
                "data-pad-selected": Tp === pp.id ? "true" : void 0,
                "data-pad-default-focus": Dp && Tp === pp.id || void 0,
                className: dp()("MenuSideBarBodyTab", {
                  ActiveMenuSideBarBodyTab: Tp === pp.id
                }),
                onClick: () => {
                  Zp(pp.id)
                },
                children: [gp && (0, Rp.jsx)("div", {
                  className: "MenuSideBarBodyTabIcon",
                  children: null !== (op = pp.iconElement) && void 0 !== op ? op : (0, Rp.jsx)(Vp.e, {
                    name: pp.faIcon
                  })
                }), (!Bp || !gp) && (0, Rp.jsx)("div", {
                  children: ap(pp.title)
                }), pp.redDot && (0, Rp.jsx)(vp.e, {
                  top: "-0.2rem",
                  right: "-1rem"
                })]
              }, pp.id)
            }))]
          }, null !== (gp = pp.title) && void 0 !== gp ? gp : op)
        })), gp && (0, Rp.jsxs)("div", {
          ...(0, Op.fb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          "aria-label": qp ? ap(gp.title) : void 0,
          title: qp ? ap(gp.title) : void 0,
          onClick: gp.onClick,
          children: [(0, Rp.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, Rp.jsx)(Vp.e, {
              name: gp.faIcon
            })
          }), !qp && (0, Rp.jsx)("div", {
            children: ap(gp.title)
          }), !qp && (0, Rp.jsx)(Vp.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
    var yp = gp(38299),
      sp = gp(3170),
      Jp = gp(4540),
      Lp = gp(2561),
      kp = gp(1894),
      Mp = gp(11817),
      np = gp(11587),
      Xp = gp(2707),
      mp = gp(5540),
      Wp = gp(106),
      cp = gp(1437),
      Gp = gp(3056),
      wp = gp(5204),
      Pp = gp(5201),
      Hp = gp(5331);

    function Yp() {
      const {
        t: pp
      } = (0, lp.D)(), {
        partyInformation: op
      } = (0, Gp.l)();
      return (0, Rp.jsx)(Op.J, {
        className: "PlayWithFriendsButton SmallTextLight PlayWithFriendsButtonIconOnly",
        showPress: !0,
        ariaLabel: pp("socialBar:playWithFriends"),
        title: pp("socialBar:playWithFriends"),
        analyticsClick: (0, Pp.l)("in_game_menu", null !== op),
        onClick: () => {
          (0, wp.b)()
        },
        children: (0, Rp.jsx)(Vp.e, {
          name: "user-group"
        })
      })
    }

    function xp() {
      const {
        gameState: pp
      } = (0, zp.m)(["gameState"]);
      return "inGame" !== pp || !Wp.featureFlags.useSocialFeatures || (0, Hp.c)() ? null : (0, Rp.jsx)(Yp, {})
    }
    var Qp = gp(4452),
      Ep = gp(1981),
      hp = gp(4976),
      tp = gp(38335),
      ep = gp(38261),
      fp = gp(4130),
      Kp = gp(4467),
      Np = gp(38522),
      po = gp(5773),
      oo = gp(38531),
      go = gp(4415),
      Zo = gp(5181),
      To = gp(1401),
      zo = gp(1415),
      Oo = gp(1662),
      Do = gp(6706);

    function ao(pp) {
      let {
        columnRef: op,
        shown: gp = !0,
        ...Tp
      } = pp;
      const zp = (0, Zp.useRef)(null),
        {
          before: Op,
          after: Dp
        } = (0, Do.e)(zp, "y");
      return (0, Zp.useLayoutEffect)((() => {
        const pp = zp.current,
          op = pp.querySelector(".ActiveMenuSideBarBodyTab");
        if (!op || 0 === pp.clientHeight) return;
        const gp = parseFloat(getComputedStyle(pp).scrollPaddingTop) || 0,
          Zp = pp.getBoundingClientRect(),
          Tp = op.getBoundingClientRect();
        Tp.top < Zp.top + gp ? pp.scrollTop -= Zp.top + gp - Tp.top : Tp.bottom > Zp.bottom - gp && (pp.scrollTop += Tp.bottom - (Zp.bottom - gp))
      }), [Tp.selectedItemId, gp]), (0, Rp.jsxs)("div", {
        ref: op,
        className: "MenuSideBar MenuSidebarScrollColumn",
        children: [(0, Rp.jsx)("div", {
          ref: zp,
          className: dp()("LegacyMenuSideBarBody MenuSidebarScroll", {
            MenuSidebarScrollMoreAbove: Op,
            MenuSidebarScrollMoreBelow: Dp
          }),
          children: (0, Rp.jsx)(Ap, {
            ...Tp
          })
        }), Dp && (0, Rp.jsx)("div", {
          className: "MenuSidebarMoreBelowCue",
          "aria-hidden": "true",
          children: (0, Rp.jsx)(Vp.e, {
            name: "angle-down"
          })
        })]
      })
    }
    var Bo = gp(3970),
      Io = gp(1233),
      bo = gp(4239),
      jo = gp(4870),
      qo = gp(2611),
      Co = gp(4142),
      io = gp(4145),
      Uo = gp(2279),
      ro = gp(1962),
      Vo = gp(9338),
      vo = gp(37887),
      So = gp(4432);

    function Ro(pp) {
      let {
        setApplySettingsCallback: op
      } = pp;
      const {
        clientEscMenuOptions: gp
      } = (0, zp.m)(["clientEscMenuOptions"]), [Tp, Dp] = (0, Zp.useState)(!1), [ap, Bp] = (0, Zp.useState)(!1), [Ip, lp] = (0, Zp.useState)(6400), [bp, jp] = (0, Zp.useState)(3600), [qp, Cp] = (0, Zp.useState)(!1), [ip, Up] = (0, Zp.useState)(!1);

      function rp(pp) {
        const op = "screenshot" === pp ? Bp : Dp;
        op(!0);
        const gp = qp ? "normals" : ip ? "depth" : null;
        vo.devTools.downloadScene(pp, {
          width: Ip,
          height: bp,
          colouring: gp
        }).catch((pp => {
          console.error("Couldn't download the scene", pp)
        })).finally((() => {
          op(!1)
        }))
      }
      return (0, Rp.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, Rp.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Rp.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, Rp.jsx)(Op.d, {
            onClick: So.h,
            children: "Open Console"
          })]
        }), (0, Rp.jsx)(Vo.d, {
          label: "Disable Ambient Occlusion",
          checked: gp.disableAmbientOcclusion,
          onClick: pp => {
            zp.b.setClientEscMenuOptions({
              disableAmbientOcclusion: pp
            }), op((() => Vo.m))
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), vo.devTools.supports("ambientLight") && (0, Rp.jsx)(Vo.i, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: gp.ambientLightIntensity,
          onChange: pp => {
            vo.devTools.setAmbientLightIntensity(pp).then((() => {
              zp.b.setClientEscMenuOptions({
                ambientLightIntensity: pp
              })
            })).catch((pp => {
              console.error("Couldn't set the ambient light", pp)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), vo.devTools.supports("weaponRaycasts") && (0, Rp.jsx)(Vo.d, {
          label: "Show Weapon Raycasts",
          checked: gp.showWeaponRaycasts,
          onClick: pp => {
            zp.b.setClientEscMenuOptions({
              showWeaponRaycasts: pp
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, Rp.jsx)(Vo.d, {
          label: "Hide Nametags",
          checked: gp.hideNametags,
          onClick: pp => {
            zp.b.setClientEscMenuOptions({
              hideNametags: pp
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), vo.devTools.supports("sceneDownload") && (0, Rp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Rp.jsxs)("div", {
            className: "SettingBox WarningBorder",
            children: [(0, Rp.jsx)(Vo.d, {
              label: "Apply normal-based coloring",
              checked: qp,
              onClick: pp => {
                Cp(pp), pp && Up(!1)
              },
              circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
            }), (0, Rp.jsx)(Vo.d, {
              label: "Apply depth-based coloring",
              checked: ip,
              onClick: pp => {
                Up(pp), pp && Cp(!1)
              },
              circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
            }), (0, Rp.jsxs)("div", {
              className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
              children: [(0, Rp.jsx)("div", {
                className: "SettingLabel",
                children: "Screenshot size in pixels (width x height)"
              }), (0, Rp.jsx)(Uo.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (pp, op) => {
                  const gp = parseInt(pp) || 6400;
                  lp(gp)
                },
                placeholderText: "width",
                maxLength: 10,
                defaultValue: Ip.toString()
              }), (0, Rp.jsx)("span", {
                children: "X"
              }), (0, Rp.jsx)(Uo.b, {
                className: "SettingsTextInput SmallTextLight",
                onValueChange: (pp, op) => {
                  const gp = parseInt(pp) || 3600;
                  jp(gp)
                },
                placeholderText: "height",
                maxLength: 10,
                defaultValue: bp.toString()
              })]
            }), (0, Rp.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, Rp.jsxs)(Op.d, {
                onClick: () => {
                  rp("screenshot")
                },
                disabled: ap,
                children: [ap && (0, Rp.jsx)(ro.d, {}), "Download Screenshot"]
              }), (0, Rp.jsxs)(Op.d, {
                onClick: () => {
                  rp("glb")
                },
                disabled: Tp,
                children: [Tp && (0, Rp.jsx)(ro.d, {}), "Download GLB"]
              })]
            })]
          }), (0, Rp.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    gp(37898);
    var Fo = gp(5547),
      Ao = gp(1446),
      yo = gp(6889),
      so = gp(37906),
      Jo = gp(4733),
      Lo = gp(4755),
      ko = gp(2023),
      Mo = gp(1597),
      no = gp(804),
      Xo = gp(2792),
      mo = gp(2907),
      Wo = gp(2011),
      co = gp(441),
      Go = gp(738),
      wo = gp(4149),
      Po = gp(2735),
      Ho = gp(6478),
      uo = gp(37912),
      Yo = gp(37921),
      xo = gp(6378),
      Qo = gp(4739),
      Eo = gp(37923),
      ho = gp(4570),
      to = gp(37945),
      eo = gp(37953),
      fo = gp(1607),
      Ko = gp(1556),
      No = gp(37959),
      pg = gp(5478),
      og = gp(4547),
      gg = gp(4199);

    function Zg(pp) {
      let {
        showing: op
      } = pp;
      const {
        t: gp
      } = (0, lp.D)(), {
        data: Zp,
        failed: Tp
      } = (0, og.l)(pg.f, op);
      return 0 === (null === Zp || void 0 === Zp ? void 0 : Zp.length) || null === Zp && !Tp ? null : (0, Rp.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, Rp.jsx)("div", {
          className: "AccountSettingsLabel",
          children: gp("paymentHistory:title")
        }), null === Zp && Tp && (0, Rp.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: gp("paymentHistory:loadFailed")
        }), null !== Zp && (0, Rp.jsx)("ul", {
          className: "PaymentHistoryList",
          children: Zp.map((pp => (0, Rp.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, Rp.jsx)(gg.d, {
              entry: pp
            }), (0, Rp.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, Rp.jsx)("div", {
                children: (0, gg.g)(gp, pp)
              }), (0, Rp.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(pp.at).toLocaleDateString(), "number" === typeof pp.orderId && ` \xb7 ${gp("paymentHistory:order",{orderId:pp.orderId})}`]
              })]
            })]
          }, (0, pg.b)(pp))))
        })]
      })
    }
    var Tg = gp(5136),
      zg = gp(1571),
      Og = gp(1840),
      Dg = gp(1190),
      ag = gp(1531),
      Bg = gp(37930),
      Ig = gp(37961),
      lg = gp(6917);

    function bg(pp) {
      let {
        showing: op
      } = pp;
      const {
        userContext: gp,
        isUserContextUpdating: Tp
      } = (0, cp.d)(), {
        t: Dp
      } = (0, lp.D)(), [ap, Bp] = (0, Zp.useState)(!1), [Ip, qp] = (0, Zp.useState)(null), [Cp, ip] = (0, Zp.useState)(null), Up = (0, Zp.useRef)(op);
      (0, Zp.useEffect)((() => (Up.current = op, () => {
        Up.current = !1
      })), [op]);
      const rp = Tp || ap,
        dp = ap || Tp && (null === Cp || void 0 === Cp ? void 0 : Cp.account) === gp.whamm;
      return (0, Rp.jsxs)("div", {
        className: "AccountSettingsDeleteAccountButtonContainer",
        children: [(0, Rp.jsxs)(Op.T, {
          onClick: async function() {
            if (!ap) {
              Bp(!0);
              try {
                const pp = await async function() {
                  const [pp, op] = await Promise.all([(0, Bg.d)(), qg(gp)]);
                  if (!Up.current) return zg.b.ok();
                  const Zp = (0, Mo.d)(gp.getPlayerName(), !Wp.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await Og.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Zp
                        }
                      },
                      subtitle: (0, Rp.jsx)(Ig.f, {
                        warning: jg(gp.hasLogin(), op),
                        subscriptions: pp
                      }),
                      confirmText: "auth:deleteAccount",
                      destructive: !0,
                      typedConfirm: op ? Dp("auth:deleteAccountTypedConfirm", {
                        playerName: Zp
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return zg.b.ok();
                  const Tp = await (0, Ao.postJsonWithMetricsCookiesAndJsonResponse)(`${ag.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: zp.b.get("gameState")
                  }, {
                    retries: 3
                  }, gp.getMetricsCookies());
                  if (Tp.error) return zg.b.error(Tp.error);
                  const {
                    deletion: Op
                  } = Tp;
                  await Og.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, Rp.jsx)(Ig.b, {
                      deletion: Op
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, bp.isDiscordClient)() && (await jp.bloxdSdkManager.discordActivity()).exit("User deleted their account");
                  return lg.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), ip({
                    account: gp.whamm
                  }), (0, yo.i)(gp.whamm, {
                    keepStoredGuest: !0
                  }), zg.b.ok()
                }(), op = pp.isError() ? pp.asError().message : null;
                qp(op)
              } catch (pp) {
                console.error("Failed to delete account:", pp), qp(Dp("auth:genericDeleteAccountError"))
              }
              Bp(!1)
            }
          },
          className: "AccountSettingsDeleteAccountButton",
          disabled: rp,
          children: [dp && (0, Rp.jsx)("div", {
            className: "DeletingAccountLoader",
            children: (0, Rp.jsx)(ro.d, {})
          }), Dp("auth:deleteAccount")]
        }), Ip && (0, Rp.jsx)("div", {
          className: "DeleteAccountError",
          children: Ip
        })]
      })
    }

    function jg(pp, op) {
      return (0, bp.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : pp ? "auth:deleteAccountLossWarning" : op ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
    }
    async function qg(pp) {
      try {
        const {
          accountCreatedAt: op
        } = await (0, Dg.m)(Wo.d.getPlayerProfile(pp, {
          lowerCaseName: pp.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== op && Date.now() - op >= 7 * co.l
      } catch (op) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", op), !0
      }
    }
    gp(37967);
    var Cg = gp(5230),
      ig = gp(6346),
      Ug = gp(6339);

    function rg(pp) {
      let {
        showing: op
      } = pp;
      const {
        t: gp
      } = (0, lp.D)(), {
        data: Zp,
        failed: Tp
      } = (0, og.l)(Cg.e, op), zp = null === Zp ? null : (0, Cg.g)(Zp);
      return (0, Rp.jsxs)("div", {
        className: "SettingBox BlockedAndIgnoredPlayers",
        children: [(0, Rp.jsx)("div", {
          className: "AccountSettingsLabel",
          children: gp("settingsMenu:blockedAndIgnoredPlayers")
        }), null === zp && !Tp && (0, Rp.jsx)(ro.d, {}), null === zp && Tp && (0, Rp.jsxs)("div", {
          className: "BlockedAndIgnoredPlayersError",
          children: [gp("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, Rp.jsx)(Op.d, {
            className: "SmallTextLight",
            onClick: () => {
              Cg.e.refresh()
            },
            children: gp("general:tryAgain")
          })]
        }), 0 === (null === zp || void 0 === zp ? void 0 : zp.length) && (0, Rp.jsx)("div", {
          className: "BlockedAndIgnoredPlayersEmpty",
          children: gp("settingsMenu:noBlockedOrIgnoredPlayers")
        }), null !== zp && zp.length > 0 && (0, Rp.jsx)("ul", {
          className: "BlockedAndIgnoredPlayersList",
          children: zp.map((pp => {
            let {
              name: op,
              exclusion: Zp
            } = pp;
            const Tp = Ug.h[Zp];
            return (0, Rp.jsxs)("li", {
              className: "BlockedAndIgnoredPlayer",
              children: [(0, Rp.jsx)("div", {
                className: "BlockedAndIgnoredPlayerName",
                children: op
              }), (0, Rp.jsx)(Op.f, {
                className: "SmallTextLight",
                onClick: () => {
                  (0, ig.i)(Tp, op, {
                    chatMessage: null
                  })
                },
                children: gp(Ug.k[Tp].text)
              })]
            }, op)
          }))
        })]
      })
    }
    const dg = (0, Zp.memo)((function(pp) {
      var op, gp;
      let {
        showing: Tp,
        inGame: Dp
      } = pp;
      const {
        t: ap,
        selectedLanguage: Bp
      } = (0, lp.D)(), {
        hideSocialLocationFrom: Ip
      } = (0, zp.m)(["hideSocialLocationFrom"]), jp = (0, Xp.usePurchasesAllowed)(), qp = (0, Tg.i)();
      (0, Qo.f)();
      const Cp = (0, Bo.d)(),
        {
          userContext: ip,
          isUserContextUpdating: Up
        } = (0, cp.d)(),
        [rp, vp] = (0, Zp.useState)(null !== (op = ip.getPlayerName()) && void 0 !== op ? op : ""),
        [Sp, Fp] = (0, Zp.useState)(null),
        Ap = (0, co.mc)((0, lp.o)(Bp.code, "general:timeLeft"), ip.superRankInfo),
        yp = null === (gp = (0, to.b)(Tp)) || void 0 === gp ? void 0 : gp.text,
        Jp = Date.now(),
        Lp = (0, Po.i)(Jp),
        kp = (0, wo.u)(Jp),
        Mp = (0, Po.e)(Jp),
        np = (0, wo.n)(Lp.id),
        {
          purchasing: mp,
          error: Gp,
          purchase: wp
        } = (0, Jo.d)(Lo.c),
        Pp = Mp && (0, Rp.jsxs)(Op.m, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, ho.c)({
              productId: kp.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, Rp.jsx)(wo.h, {}), ap(np.giftKey)]
        }),
        Hp = (0, wo.l)(ip.getPlayerRanks(), Jp),
        Yp = (0, wo.r)(ip.superRankInfo, Jp),
        xp = (0, Yo.d)(),
        Qp = (0, xo.d)(null !== Yp && void 0 !== Yp ? Yp : Jp, "superRankEnds:settingsLine"),
        hp = Lp.id !== Go.t.id || (0, co.Dc)(ip.superRankInfo),
        tp = hp && !Hp && (0, co.Dc)(ip.superRankInfo) ? ip.superRankInfo : null,
        ep = Ap ? ap("general:timeLeft", {
          time: Ap
        }) : !(hp && jp) && yp,
        [fp, Kp] = (0, Zp.useState)(!1),
        [Np, po] = (0, Zp.useState)(!1),
        oo = (0, Zp.useRef)(null),
        go = (0, Zp.useRef)(null);
      (0, Fo.b)(go, Dp);
      const Zo = (0, Zp.useRef)(null),
        zo = (0, Xo.e)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        Oo = ip !== Ao.NULL_USER_CONTEXT && !ip.isLoggedIn(),
        Do = Oo && 0 !== (null === zo || void 0 === zo ? void 0 : zo.length),
        ao = Oo && !ip.hasLogin(),
        [Io, bo] = (0, Zp.useState)([]),
        [jo, qo] = (0, Zp.useState)(!1),
        Co = ip.playerHasRank("youtuber"),
        io = (0, Zp.useCallback)((() => Wo.d.getPlayerProfile(ip, {
          lowerCaseName: ip.getPlayerName().toLowerCase()
        }).then((pp => {
          bo(pp.socialLinks)
        })).catch((pp => {
          console.error("Failed to refresh social links", pp)
        }))), [ip]);

      function vo(pp) {
        pp !== rp && ((0, Mo.l)(pp) ? (pp = (0, Mo.m)(pp), Fp(ap("homePage:nameCharacters"))) : Fp(null), oo.current && (oo.current.value = pp), vp(pp))
      }
      return (0, Zp.useEffect)((() => (!0 === Tp ? (clearInterval(Zo.current), Zo.current = setInterval(Cp, 1e3)) : clearInterval(Zo.current), () => {
        clearInterval(Zo.current)
      })), [Tp, Cp]), (0, Zp.useEffect)((() => {
        var pp;
        vp(null !== (pp = ip.getPlayerName()) && void 0 !== pp ? pp : "")
      }), [ip]), (0, Zp.useEffect)((() => {
        if (!Tp || !Co || Up) return;
        let pp = !1;
        return qo(!0), bo([]), Wo.d.getPlayerProfile(ip, {
          lowerCaseName: ip.getPlayerName().toLowerCase()
        }).then((op => {
          pp || bo(op.socialLinks)
        })).catch((pp => {
          console.error("Failed to load social links", pp)
        })).finally((() => {
          pp || qo(!1)
        })), () => {
          pp = !0
        }
      }), [Tp, Co, Up, ip]), (0, Rp.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Dp && (0, Rp.jsx)(fo.b, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: ap("settingsMenu:accountSettingsInGameWarning")
        }), (0, Rp.jsxs)("div", {
          ref: go,
          className: dp()("AccountSettingsLockable", {
            AccountSettingsLocked: Dp
          }),
          "data-pad-ignore": Dp || void 0,
          children: [(0, Rp.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [(0, Rp.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsNameLabel",
              children: [ap("homePage:discordNamePopupTitle"), (0, Rp.jsxs)(ko.LinkPreserveSearch, {
                className: "AccountSettingsViewProfile",
                to: (0, no.i)({
                  name: ip.getPlayerName()
                }),
                onClick: () => {
                  To.b.close()
                },
                children: [(0, Rp.jsx)(Vp.e, {
                  name: "arrow-up-right-from-square"
                }), " ", ap("profileCard:viewProfile")]
              })]
            }), (0, Rp.jsxs)("div", {
              className: "EnterAccNameDivWrapper",
              "data-pad-initial-area": !0,
              children: [(0, Rp.jsxs)("div", {
                className: "EnterAccNameInputRow",
                children: [Wp.featureFlags.canChangeName && (0, Rp.jsx)(Uo.b, {
                  className: "EnterName",
                  placeholderText: ap("homePage:enterName"),
                  maxLength: Mo.i,
                  defaultValue: rp,
                  onValueChange: pp => {
                    vo(pp)
                  },
                  forcedText: fp || !Wp.featureFlags.canChangeName ? rp : null,
                  blurOnEnter: !0,
                  domRef: oo
                }), (0, Rp.jsx)(Op.d, {
                  className: "ChooseRandomNameButton",
                  onClick: () => {
                    vo((0, Mo.h)())
                  },
                  children: (0, Rp.jsx)(Vp.e, {
                    name: "dice",
                    className: "ChooseRandomNameIcon"
                  })
                }), !Wp.featureFlags.canChangeName && (0, Rp.jsx)("div", {
                  className: "EnterName NoInput",
                  children: (0, Mo.d)(rp, !Wp.featureFlags.canSeeRealPlayerNames)
                })]
              }), (0, Rp.jsx)(Op.d, {
                className: "ChooseNameButton",
                disabled: fp || rp === ip.getPlayerName(),
                onClick: () => {
                  rp.length < Mo.k ? Fp(ap("homePage:changeNameMinLengthError", {
                    length: Mo.k
                  })) : rp.length > Mo.i ? Fp(ap("homePage:changeNameMaxLengthError", {
                    length: Mo.i
                  })) : (Kp(!0), Fp(null), (0, so.h)(ip, rp).then((pp => {
                    Kp(!1), "taken" === pp.outcome ? Fp(ap("homePage:nameTaken")) : "refused" === pp.outcome ? Fp(pp.message) : "failed" === pp.outcome && Fp(ap((0, so.g)(pp.failure)))
                  })))
                },
                children: ap("general:choose")
              })]
            }), Sp && (0, Rp.jsx)("div", {
              className: "ChooseAccNameError",
              children: Sp
            })]
          }), (0, Rp.jsx)(Vo.d, {
            label: (() => {
              if ((0, Ko.n)(Ip)) {
                const pp = (0, lp.o)(Bp.code, "general:timeLeft"),
                  op = (0, co.bb)(pp, Date.now(), Ip + Ko.l);
                return `${ap("settingsMenu:hideSocialLocation")} (${ap("general:timeLeft",{time:op})})`
              }
              return ap("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const pp = !(0, Ko.n)(Ip);
              (0, Ep.reportAnalyticsClick)({
                id: "social.hide_location",
                value: pp ? "on" : "off"
              }), po(!0), Wo.d.setHideSocialLocation(ip, pp).then((() => {
                zp.b.set({
                  hideSocialLocationFrom: pp ? Date.now() : null
                })
              })).finally((() => {
                po(!1)
              }))
            },
            checked: (0, Ko.n)(Ip),
            disabled: Np
          }), Co && (0, Rp.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, Rp.jsx)("div", {
              className: "AccountSettingsLabel",
              children: ap("settingsMenu:socialLinks")
            }), jo && (0, Rp.jsx)(ro.d, {}), !jo && (0, Rp.jsx)(No.e, {
              socialLinks: Io,
              editable: !0,
              userContext: ip,
              onLinksUpdated: io
            })]
          }), (0, Rp.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Rp.jsx)("div", {
              className: "AccountSettingsLabel",
              children: ap(Do ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, Rp.jsx)(mo.d, {
              showProgressUpdateMessage: !0,
              screenLocksInGame: !0,
              withLostAccountLink: !0
            }), Wp.featureFlags.useLogin && (null !== ip.loggedInInfo || ip.isLoggedIn()) && (0, Rp.jsxs)(Rp.Fragment, {
              children: [(0, Rp.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, Rp.jsxs)(Op.T, {
                onClick: () => {
                  (0, yo.i)(ip.whamm)
                },
                analyticsClick: {
                  id: "auth.sign_out",
                  value: ip.type
                },
                className: "AccountSettingsSignedInButton",
                children: [(0, Rp.jsx)(Vp.e, {
                  name: "right-from-bracket"
                }), ap("auth:signOut")]
              })]
            })]
          }), null !== tp && (0, Rp.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Rp.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, Rp.jsx)(wo.g, {
                tierId: tp.tier
              })
            }), (0, Rp.jsx)(Eo.d, {
              showing: Tp
            })]
          }), !Hp && jp && (0, Rp.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Rp.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, Rp.jsx)(wo.g, {
                tierId: Lp.id
              })
            }), null !== Yp && (0, Rp.jsx)(Ho.c, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: Yp,
              timeLeft: xp ? Qp : void 0
            }), (0, Rp.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, Rp.jsxs)(Op.m, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, sp.l)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, Rp.jsx)(wo.h, {}), ap(null !== Yp ? "store:upgradeToHyperRank" : np.getKey)]
              }), null !== Yp && (0, Rp.jsx)(uo.b, {
                className: "AccountSettingsHyperRankProlong"
              }), Pp]
            }), (0, Rp.jsx)(Tg.c, {
              ...qp
            })]
          }), Hp && (0, Rp.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Rp.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, Rp.jsx)(wo.g, {
                tierId: Lp.id
              }), ep && (0, Rp.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", ep, ")"]
              })]
            }), hp && (0, Rp.jsx)(Eo.d, {
              showing: Tp
            }), jp && Mp && (0, Rp.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, co.Dc)(ip.superRankInfo) && (0, Rp.jsx)(eo.d, {
                subscribable: Lp.id === Go.g.id,
                days: kp.product.days,
                price: kp.price,
                buying: mp,
                onBuyDays: () => {
                  wp(kp.id, "accountSettings")
                }
              }), Pp]
            }), Gp && (0, Rp.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: ap(Gp)
            }), (0, Rp.jsx)(Tg.c, {
              ...qp
            })]
          }), (0, Rp.jsx)(Zg, {
            showing: Tp
          }), Wp.featureFlags.useSocialFeatures && (0, Rp.jsx)(rg, {
            showing: Tp
          }), (0, Rp.jsxs)("div", {
            className: "SettingBoxGroup AccountSettingsDeleteAccountGroup",
            children: [(0, Rp.jsxs)("div", {
              className: "SettingBox AccountSettingsDeleteAccount SettingBoxWarning",
              children: [(0, Rp.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: ap(Vg(ao, Do))
              }), (0, bp.isDiscordClient)() && (0, Rp.jsx)("div", {
                className: "AccountSettingsDeleteAccountButtonTitle",
                children: ap("auth:discordActivityKickWarning")
              }), (0, Rp.jsx)(bg, {
                showing: Tp
              })]
            }), (0, Rp.jsx)("div", {
              className: "SettingBox SettingsBoxWarning",
              children: ap(ao ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
            })]
          })]
        })]
      })
    }));

    function Vg(pp, op) {
      return pp ? op ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
    }
    gp(37973);
    var vg = gp(37975),
      Sg = gp(5319),
      Rg = gp(1574),
      Fg = gp(1941),
      Ag = gp(37991),
      yg = gp(38010);
    const sg = [.8, .9, 1, 1.1, 1.25],
      Jg = (0, Zp.memo)((function(pp) {
        let {
          inGame: op
        } = pp;
        const {
          t: gp,
          selectedLanguage: Zp
        } = (0, lp.D)(), {
          clientEscMenuOptions: Tp,
          showDebugOverlay: Op,
          isTouchScreen: Dp
        } = (0, zp.m)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), ap = (0, bo.h)("hideCoordinates");
        let Bp = "settingsMenu:showCoordinates",
          Ip = "settingsMenu:showChunkCoordinates";

        function bp(pp) {
          const op = new Intl.DisplayNames([pp], {
            type: "language"
          }).of(pp);
          return op.charAt(0).toUpperCase() + op.slice(1)
        }
        return ap && (Bp = "settingsMenu:showCoordinatesHidden", Ip = "settingsMenu:showChunkCoordinatesHidden"), (0, Rp.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [op && Wp.featureFlags.canUseInviteLinks && (0, Rp.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Rp.jsx)("div", {
              className: "SettingsMenuInviteHeader",
              children: gp("settingsMenu:inviteLink")
            }), (0, Rp.jsx)(vg.h, {})]
          }), (0, Rp.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Rp.jsx)("div", {
              className: "SliderText",
              style: {
                marginBottom: "10px"
              },
              children: gp("settingsMenu:language")
            }), (0, Rp.jsx)(Sg.d, {
              options: Object.entries(lp.j).map((pp => {
                let [op, gp] = pp;
                return {
                  label: (0, Rp.jsxs)("div", {
                    className: "SettingsMenuLanguageOption",
                    children: [(0, Rp.jsx)("img", {
                      src: gp.flagImg,
                      alt: "flag"
                    }), (0, Rp.jsxs)("span", {
                      children: [bp(op), " ", (0, Rp.jsxs)("span", {
                        className: "SettingsMenuLanguageOptionCode",
                        children: ["(", op, ")"]
                      })]
                    })]
                  }),
                  value: op
                }
              })),
              value: Zp.code,
              onChange: pp => {
                Rg.f.get().setCurrentLanguage(pp.value)
              }
            })]
          }), (0, Rp.jsx)(Vo.f, {
            label: gp("settingsMenu:uiSize"),
            options: sg.map((pp => ({
              value: String(pp),
              label: `${Math.round(100*pp)}%`
            }))),
            value: String(Tp.uiSize),
            onChange: pp => {
              zp.b.setClientEscMenuOptions({
                uiSize: Number(pp)
              })
            },
            circleInfoText: gp("settingsMenu:uiSizeInfo")
          }), op && Dp && (0, yg.c)() && (0, Rp.jsx)(Ag.c, {}), !(0, Wp.isMobileApp)() && (0, Fg.h)() && Wp.featureFlags.useForceRotateForceFullscreenOverlay && (0, Rp.jsx)(Vo.d, {
            label: gp("settingsMenu:disableFullscreenMode"),
            checked: Tp.disableFullscreen,
            onClick: pp => {
              zp.b.setClientEscMenuOptions({
                disableFullscreen: pp
              })
            }
          }), (0, Rp.jsx)(Vo.d, {
            label: gp(Bp),
            checked: Tp.showCoordinates,
            onClick: pp => {
              zp.b.setClientEscMenuOptions({
                showCoordinates: pp
              })
            },
            disabled: ap
          }), (0, Rp.jsx)(Vo.d, {
            label: gp(Ip),
            checked: Tp.showChunkCoordinates,
            onClick: pp => {
              zp.b.setClientEscMenuOptions({
                showChunkCoordinates: pp
              })
            },
            disabled: ap
          }), (0, Rp.jsx)(Vo.d, {
            label: gp("settingsMenu:showFps"),
            checked: Tp.showFPS,
            onClick: pp => {
              zp.b.setClientEscMenuOptions({
                showFPS: pp
              })
            }
          }), (0, Rp.jsx)(Vo.d, {
            label: gp("settingsMenu:disableBunnyHopping"),
            checked: Tp.disableBunnyHopping,
            onClick: pp => {
              zp.b.setClientEscMenuOptions({
                disableBunnyHopping: pp
              })
            }
          }), (0, jp.y)() && (0, Rp.jsx)(Vo.d, {
            label: gp("settingsMenu:showChat"),
            checked: Tp.showChat,
            onClick: pp => {
              zp.b.setClientEscMenuOptions({
                showChat: pp
              })
            }
          }), (0, Rp.jsx)(Vo.d, {
            label: gp("settingsMenu:showDebugOverlay"),
            checked: Op,
            onClick: pp => {
              zp.b.set({
                showDebugOverlay: pp
              })
            }
          }), Wp.featureFlags.useSocialFeatures && (0, Rp.jsx)(Vo.d, {
            label: gp("settingsMenu:showFriendOnlineToasts"),
            checked: Tp.showFriendOnlineToasts,
            onClick: pp => {
              zp.b.setClientEscMenuOptions({
                showFriendOnlineToasts: pp
              })
            }
          }), (0, Rp.jsx)(Vo.d, {
            label: gp("settingsMenu:showNewItemIndicator"),
            checked: Tp.showNewItemIndicator,
            onClick: pp => {
              zp.b.setClientEscMenuOptions({
                showNewItemIndicator: pp
              })
            }
          }), (0, Rp.jsx)(Vo.d, {
            label: gp("settingsMenu:showTeamSymbols"),
            checked: Tp.showTeamSymbols,
            onClick: pp => {
              zp.b.setClientEscMenuOptions({
                showTeamSymbols: pp
              })
            },
            circleInfoText: gp("settingsMenu:showTeamSymbolsInfo")
          })]
        })
      })),
      Lg = (0, Zp.memo)((function() {
        const {
          t: pp
        } = (0, lp.D)(), {
          soundVolume: op,
          musicVolume: gp,
          clientEscMenuOptions: Zp
        } = (0, zp.m)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
        return (0, Rp.jsxs)("div", {
          className: "SettingsMenuRightInner",
          children: [(0, Rp.jsx)(Vo.i, {
            name: pp("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: gp,
            onChange: pp => {
              zp.b.set({
                musicVolume: Math.round(100 * pp) / 100
              })
            },
            format: pp => pp.toFixed(2)
          }), (0, Rp.jsx)(Vo.i, {
            name: pp("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: op,
            onChange: pp => {
              zp.b.set({
                soundVolume: Math.round(100 * pp) / 100
              })
            },
            format: pp => pp.toFixed(2)
          }), (0, Rp.jsx)(Vo.d, {
            label: pp("settingsMenu:showSoundDirections"),
            checked: Zp.showSoundDirections,
            onClick: pp => {
              zp.b.setClientEscMenuOptions({
                showSoundDirections: pp
              })
            },
            circleInfoText: pp("settingsMenu:showSoundDirectionsInfo")
          })]
        })
      }));
    var kg = gp(1164),
      Mg = gp(38012),
      ng = gp(2958),
      Xg = gp(38017),
      mg = gp(3123);
    const Wg = {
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
      cg = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function Gg(pp) {
      let {
        setting: op,
        value: gp
      } = pp;
      const {
        t: Tp
      } = (0, lp.D)(), zp = (0, ng.d)(), [Op, Dp] = (0, Zp.useState)(null), [ap, Bp] = (0, Zp.useState)(!1), [Ip, bp] = (0, Zp.useState)(null);
      return (0, Zp.useEffect)((() => {
        "remindersOn" === op && (0, mg.f)().then((pp => {
          zp.current && bp((() => pp))
        }), (pp => {
          console.error("Couldn't tell whether this device can take push notifications:", pp)
        }))
      }), [op, zp]), (0, Rp.jsx)(Vo.d, {
        className: dp()({
          DailyDropSettingFailed: ap
        }),
        label: Tp(cg[op].label),
        checked: null !== Op && void 0 !== Op ? Op : gp,
        note: ap ? Tp("dailyDrop:settingFailed") : void 0,
        onClick: pp => {
          null === Op && (Dp(pp), Bp(!1), pp && null !== Ip && Ip().catch((pp => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", pp)
          })), (0, Kp.n)("daily_drop.setting", `${cg[op].reportAs}_${pp?"on":"off"}`), "remindersOn" === op && (0, Xg.h)(), (0, Kp.r)("hidden" === op ? {
            hidden: pp
          } : {
            remindersOn: pp
          }).catch((pp => {
            console.error(`Failed to save the Lucky Skin Block's ${op} setting:`, pp), zp.current && Bp(!0)
          })).finally((() => {
            zp.current && Dp(null)
          })))
        }
      })
    }
    const wg = (0, Zp.memo)((function() {
      const {
        t: pp
      } = (0, lp.D)(), {
        clientEscMenuOptions: op
      } = (0, zp.m)(["clientEscMenuOptions"]), {
        userContext: gp
      } = (0, cp.d)(), Zp = gp.dailyDrop;
      return (0, Rp.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Wp.featureFlags.useSocialFeatures && (0, Rp.jsx)(Vo.f, {
          label: pp("notificationSettings:friendRequests"),
          options: kg.b.map((op => ({
            value: op,
            label: pp(Wg[op].label)
          }))),
          value: op.friendRequestNotifications,
          onChange: pp => {
            zp.b.setClientEscMenuOptions({
              friendRequestNotifications: pp
            })
          },
          circleInfoText: (0, Rp.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: kg.b.map((op => (0, Rp.jsxs)("div", {
              children: [(0, Rp.jsx)("b", {
                children: pp(Wg[op].label)
              }), ": ", pp(Wg[op].info)]
            }, op)))
          })
        }), null !== Zp && (0, Rp.jsxs)(Rp.Fragment, {
          children: [(0, Rp.jsx)(Gg, {
            setting: "remindersOn",
            value: Zp.remindersOn
          }), (0, Rp.jsx)(Gg, {
            setting: "hidden",
            value: Zp.hidden
          })]
        }), (0, Rp.jsx)(Mg.d, {})]
      })
    }));
    var Pg = gp(37808),
      Hg = gp(937),
      ug = gp(1064),
      Yg = gp(1125),
      xg = gp(5617),
      Qg = gp(5614),
      Eg = gp(776),
      hg = gp(20),
      tg = gp(38024),
      eg = gp(38027),
      fg = gp(37802),
      Kg = gp(38041),
      Ng = gp(6613),
      pZ = gp(38057),
      oZ = gp(38066),
      gZ = gp(38069),
      ZZ = gp(33);

    function TZ(pp) {
      var op, Tp, Op;
      let {
        minChunkAddDist: Dp,
        getValue: ap,
        onChange: Bp,
        setApplySettingsCallback: Ip
      } = pp;
      const {
        t: bp
      } = (0, lp.D)(), {
        clientEscMenuOptions: jp
      } = (0, zp.m)(["clientEscMenuOptions", "showDistantNametags"]), qp = (0, Zp.useRef)(jp.antiAliasing), ip = (0, Zp.useRef)(jp.useWebGpu), [Up, rp] = (0, Zp.useState)(null), [Vp, vp] = (0, Zp.useState)(!1), [Sp, Fp] = (0, Zp.useState)((() => (0, Qg.d)(Wp.featureFlags.settings.canUseShaderPacks))), [Ap] = (0, Zp.useState)((() => zp.b.isWebGpuDefaultOff())), [yp] = (0, Zp.useState)(ug.m), [sp] = (0, Zp.useState)(Yg.h), [Jp] = (0, Zp.useState)((() => !0 === ZZ.j.getItem(Cp.mc)));
      (0, Zp.useEffect)((() => {
        let pp = !1;
        return (0, Wp.hasUsableWebGpuAdapter)().then((async op => {
          const gp = !op && await (0, gZ.d)();
          pp || (rp(op || gp), vp(gp))
        })), (0, Qg.j)(Wp.featureFlags.settings.canUseShaderPacks) && (0, xg.c)().then((async op => {
          const Zp = null !== op && await async function(pp) {
            const [{
              isShaderPackActive: op
            }, {
              loadPageShaderPackCompiler: Zp
            }] = await Promise.all([gp.e(183).then((() => gp(9314))), Promise.all([gp.e(104), gp.e(176)]).then((() => gp(9287)))]);
            return op(pp, await Zp())
          }(op);
          pp || Fp(Zp)
        })), () => {
          pp = !0
        }
      }), []);
      const Lp = (!(Sp && !Jp) || !Vp) && Up,
        kp = (0, eg.e)(jp.useWebGpu, Lp, Sp, Ap, yp, sp),
        Mp = (0, bo.h)("lightingOverride"),
        np = !(0, Eg.G)(Mp);
      let Xp = "settingsMenu:enableLighting";
      np && (Xp = Mp ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const mp = pp => {
          var op, gp;
          const Zp = null !== (op = pp.antiAliasing) && void 0 !== op ? op : jp.antiAliasing,
            Tp = null !== (gp = pp.useWebGpu) && void 0 !== gp ? gp : jp.useWebGpu,
            zp = Zp !== qp.current || Tp !== ip.current;
          Ip(zp ? () => Vo.m : null)
        },
        cp = (0, bo.h)("fogChunkDistanceOverride"),
        Gp = (0, bo.h)("fogBlockDistanceOverride"),
        wp = !(0, Eg.G)(cp) || !(0, Eg.G)(Gp),
        Pp = wp ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [Hp, Yp] = (0, Pg.b)(Dp),
        [xp, Qp] = (0, oZ.d)(Dp),
        Ep = bp("settingsMenu:chunkLoadDistanceDeviceLimit"),
        hp = Math.min(null !== (op = ap("chunkHorizAddDist")) && void 0 !== op ? op : Dp[0], xp),
        [tp] = (0, Zp.useState)((() => (0, fg.i)("chunkHorizAddDist"))),
        [ep] = (0, Zp.useState)((() => (0, fg.i)("chunkVertAddDist"))),
        fp = !wp && (0, fg.d)(jp, hp);
      return (0, Rp.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Rp.jsx)(Vo.i, {
          name: bp("settingsMenu:horizontalChunkLoadDistance"),
          min: Dp[0],
          max: Hp,
          selectableMax: xp,
          cappedNote: Ep,
          cappedNoteOnPush: !0,
          formatLabel: (0, fg.h)(xp, tp, Dp),
          step: 1,
          initValue: hp,
          onChange: pp => {
            !0 === ap("showFog") && pp < ap("fogChunkDistance") && Bp("fogChunkDistance", pp), Bp("chunkHorizAddDist", pp, tp.toSave(pp, xp, Dp)), hg.e.Zl("updatedChunkLoadDist")
          },
          circleInfoText: bp("settingsMenu:chunkLoadDistanceInfo")
        }), (0, Rp.jsx)(Vo.i, {
          name: bp("settingsMenu:verticalChunkLoadDistance"),
          min: Dp[1],
          max: Yp,
          selectableMax: Qp,
          cappedNote: Ep,
          cappedNoteOnPush: !0,
          formatLabel: (0, fg.h)(Qp, ep, Dp),
          step: 1,
          initValue: Math.min(null !== (Tp = ap("chunkVertAddDist")) && void 0 !== Tp ? Tp : Dp[1], Qp),
          onChange: pp => {
            Bp("chunkVertAddDist", pp, ep.toSave(pp, Qp, Dp)), hg.e.Zl("updatedChunkLoadDist")
          },
          circleInfoText: bp("settingsMenu:chunkLoadDistanceInfo"),
          className: "VerticalChunkLoadSlider"
        }), (0, Rp.jsx)(Vo.d, {
          label: bp("settingsMenu:chunkFadeIn"),
          checked: jp.chunkFadeIn,
          onClick: pp => {
            zp.b.setClientEscMenuOptions({
              chunkFadeIn: pp
            })
          },
          circleInfoText: bp("settingsMenu:chunkFadeInInfo")
        }), vo.devTools.supports("chunkBorders") && (0, Rp.jsx)(Vo.d, {
          label: bp("settingsMenu:showChunkBorders"),
          checked: jp.showChunkBorders,
          onClick: pp => {
            zp.b.setClientEscMenuOptions({
              showChunkBorders: pp
            })
          },
          circleInfoText: bp("settingsMenu:showChunkBordersInfo")
        }), (0, Rp.jsx)(Vo.d, {
          label: bp(Xp),
          checked: jp.enableLighting,
          onClick: pp => {
            zp.b.setClientEscMenuOptions({
              enableLighting: pp
            })
          },
          disabled: np
        }), (0, Rp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Rp.jsx)(Vo.d, {
            label: bp(Pp),
            checked: jp.showFog,
            onClick: pp => {
              zp.b.setClientEscMenuOptions({
                showFog: pp
              })
            },
            disabled: wp,
            className: dp()({
              SettingBoxWarning: fp
            })
          }), (0, Rp.jsx)(Vo.i, {
            name: bp("settingsMenu:fogChunkDistance"),
            min: Dp[0],
            max: Hg.e.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Op = jp.fogChunkDistance) && void 0 !== Op ? Op : Dp[0],
            onChange: pp => {
              zp.b.setClientEscMenuOptions({
                fogChunkDistance: pp
              }), hg.e.Zl("fogChunkDistanceChanged", pp)
            },
            circleInfoText: bp("settingsMenu:fogChunkDistanceInfo"),
            disabled: wp || !1 === ap("showFog"),
            className: dp()({
              SettingBoxWarning: fp
            })
          }), fp && (0, Rp.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: bp("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, Rp.jsx)(tg.e, {}), (0, Rp.jsx)(Vo.d, {
          label: bp("settingsMenu:disableViewBobbing"),
          checked: jp.disableBobbing,
          onClick: pp => {
            zp.b.setClientEscMenuOptions({
              disableBobbing: pp
            })
          },
          circleInfoText: bp("settingsMenu:disableViewBobbingInfo")
        }), (0, Rp.jsx)(Vo.d, {
          label: bp("settingsMenu:antiAliasing"),
          checked: jp.antiAliasing,
          onClick: pp => {
            mp({
              antiAliasing: pp
            }), (0, Ng.g)("antiAliasing"), zp.b.setClientEscMenuOptions({
              antiAliasing: pp
            })
          },
          circleInfoText: bp("settingsMenu:antiAliasingInfo")
        }), (0, Rp.jsx)(Kg.e, {}), (0, Rp.jsx)(Vo.d, {
          label: bp("settingsMenu:pixelSmoothing"),
          checked: jp.pixelSmoothing,
          onClick: pp => {
            zp.b.setClientEscMenuOptions({
              pixelSmoothing: pp
            })
          },
          circleInfoText: bp("settingsMenu:pixelSmoothingInfo")
        }), (0, Rp.jsx)(Vo.d, {
          label: bp("settingsMenu:distantNametags"),
          checked: (0, pZ.d)(),
          onClick: pp => {
            zp.b.set({
              showDistantNametags: pp
            })
          },
          circleInfoText: bp("settingsMenu:distantNametagsInfo")
        }), (0, Rp.jsx)(Vo.d, {
          label: bp(kp.translationKey),
          checked: kp.checked,
          onClick: pp => {
            mp({
              useWebGpu: pp
            }), zp.b.setWebGpuSettingByToggle(pp)
          },
          circleInfoText: bp("settingsMenu:newWebGpuInfo"),
          disabled: kp.disabled
        })]
      })
    }
    var zZ = gp(6611),
      OZ = (gp(11842), gp(2573)),
      DZ = gp(2581),
      aZ = gp(828),
      BZ = gp(988),
      IZ = gp(2586),
      lZ = gp(2595),
      bZ = gp(11847),
      jZ = gp(11849),
      qZ = gp(11858),
      CZ = gp(11863),
      iZ = gp(11873),
      UZ = gp(11888),
      rZ = gp(12344);

    function dZ() {
      var pp, op, gp, Zp;
      const Tp = (0, rZ.h)(),
        zp = (0, rZ.b)();
      return (0, Rp.jsx)(UZ.i, {
        legacyRow: {
          rowIcons: Tp,
          pinnedIcons: {
            rightOfCamera: null !== (pp = null === (op = zp.rightOfCamera) || void 0 === op ? void 0 : op.icon) && void 0 !== pp ? pp : null,
            leftEnd: null !== (gp = null === (Zp = zp.leftEnd) || void 0 === Zp ? void 0 : Zp.icon) && void 0 !== gp ? gp : null
          }
        }
      })
    }
    const VZ = [function() {
      return (0, Rp.jsx)(UZ.e, {
        Editor: dZ
      })
    }, CZ.e, qZ.e, function() {
      return (0, Rp.jsx)(jZ.c, {})
    }, iZ.b];

    function vZ() {
      return (0, Rp.jsx)(Rp.Fragment, {
        children: VZ.map(((pp, op) => (0, Rp.jsx)(pp, {}, op)))
      })
    }
    var SZ = gp(11960),
      RZ = gp(6506);

    function FZ() {
      const {
        t: pp
      } = (0, lp.D)(), {
        isTouchScreen: op,
        clientEscMenuOptions: gp,
        gameState: Tp
      } = (0, zp.m)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Dp = (0, bo.h)("ezBridging"), ap = (0, bo.h)("ezTowering"), Bp = "inGame" !== Tp || !0 === Dp, Ip = (0, BZ.e)(), bp = null !== Ip && ("inGame" !== Tp || !0 === ap), [, jp] = (0, Zp.useReducer)((pp => pp + 1), 0), qp = (0, bZ.e)(), [Cp, ip] = (0, Zp.useState)(RZ.d);
      return (0, Rp.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [qp && (0, Rp.jsxs)("div", {
          className: "SettingBox SettingBoxWithButton",
          children: [(0, Rp.jsx)("div", {
            children: pp("controller:settingsControlsNote")
          }), (0, Rp.jsx)(Op.Y, {
            onClick: () => {
              zp.b.set({
                openSettingsCategory: "controller"
              })
            },
            children: pp("controller:settingsOpenController")
          })]
        }), (0, Wp.isTouchscreen)() && !(0, Wp.isMobile)() ? (0, Rp.jsx)(Rp.Fragment, {
          children: (0, Rp.jsx)(Vo.d, {
            label: pp("settingsMenu:useTouchControls"),
            checked: Cp,
            onClick: pp => {
              (0, RZ.b)(pp), ip(pp)
            }
          })
        }) : null, op && (0, Rp.jsx)(vZ, {}), (op || qp) && (0, Rp.jsx)(SZ.c, {}), Bp && (0, Rp.jsx)(Vo.d, {
          label: pp("settingsMenu:ezBridging"),
          checked: gp.ezBridging,
          onClick: pp => {
            zp.b.setClientEscMenuOptions({
              ezBridging: pp
            })
          },
          circleInfoText: pp("settingsMenu:ezBridgingInfo")
        }), bp && (0, Rp.jsx)(Vo.d, {
          label: pp("settingsMenu:ezTowering"),
          checked: gp.ezTowering,
          onClick: pp => {
            zp.b.setClientEscMenuOptions({
              ezTowering: pp
            })
          },
          circleInfoText: pp("jump" === Ip ? "ezTowering:jumpInfo" : "settingsMenu:ezToweringInfo")
        }), (0, Rp.jsx)(Vo.d, {
          label: pp("settingsMenu:crouchToggle"),
          checked: gp.crouchIsToggle,
          onClick: pp => {
            zp.b.setClientEscMenuOptions({
              crouchIsToggle: pp
            })
          },
          circleInfoText: pp("settingsMenu:crouchToggleInfo")
        }), (0, Rp.jsx)(Vo.d, {
          label: pp("settingsMenu:hideUiToggle"),
          checked: gp.hideUiIsToggle,
          onClick: pp => {
            zp.b.setClientEscMenuOptions({
              hideUiIsToggle: pp
            })
          },
          circleInfoText: pp("settingsMenu:hideUiToggleInfo")
        }), "mouseOnly" !== (0, aZ.e)() && (0, Rp.jsx)(Vo.i, {
          name: pp("settingsMenu:touchscreenSensitivity"),
          min: 1,
          max: 900,
          step: 1,
          initValue: gp.touchscreenSensitivity,
          onChange: pp => {
            zp.b.setClientEscMenuOptions({
              touchscreenSensitivity: pp
            })
          }
        }), !(0, Wp.isMobile)() && (0, Rp.jsx)(Vo.i, {
          name: pp("settingsMenu:mouseSensitivity"),
          min: 1,
          max: 200,
          step: 1,
          initValue: gp.mouseSensitivity,
          onChange: pp => {
            zp.b.setClientEscMenuOptions({
              mouseSensitivity: pp
            })
          }
        }), !(0, Wp.isMobile)() && (0, Rp.jsxs)("div", {
          className: "ControlsContainer",
          children: [(0, Rp.jsx)("div", {
            className: "SliderText",
            children: pp("settingsMenu:keyBindings")
          }), OZ.d.map((op => (0, Rp.jsx)(AZ, {
            title: pp(op.name.translationKey, op.name.params),
            defaultOpen: OZ.f.has(op.id),
            children: op.actions.map((pp => (0, Rp.jsx)(yZ, {
              noaAction: pp,
              forceUpdate: jp,
              clashesWith: op.clashesWith,
              showPadGlyph: qp
            }, pp)))
          }, op.name.translationKey))), (0, Rp.jsx)(Op.T, {
            className: "ResetBindingsButton",
            onClick: () => {
              (0, OZ.H)(), jp()
            },
            children: pp("controls:resetBindings")
          })]
        })]
      })
    }

    function AZ(pp) {
      let {
        title: op,
        defaultOpen: gp,
        children: Tp
      } = pp;
      const [zp, Op] = (0, Zp.useState)(gp);
      return (0, Rp.jsxs)("div", {
        className: dp()("ControlsSection", {
          Collapsed: !zp
        }),
        children: [(0, Rp.jsxs)("div", {
          className: "ControlsSectionHeader",
          "data-pad-focusable": !0,
          onClick: () => {
            Op(!zp)
          },
          children: [(0, Rp.jsx)("div", {
            className: "ControlsSectionTitle",
            children: op
          }), (0, Rp.jsx)("div", {
            className: "ControlsSectionChevron",
            children: "\u25be"
          })]
        }), zp && (0, Rp.jsx)("div", {
          className: "ControlsSectionRows",
          children: Tp
        })]
      })
    }

    function yZ(pp) {
      let {
        noaAction: op,
        forceUpdate: gp,
        clashesWith: Tp,
        showPadGlyph: zp
      } = pp;
      const {
        t: Dp
      } = (0, lp.D)(), ap = (0, lZ.c)(op), [Bp, Ip] = (0, Zp.useState)(!1), [bp, jp] = (0, Zp.useState)("controls:clickToEnterNewBinding"), [qp, Cp] = (0, Zp.useState)(null), [ip, Up] = (0, Zp.useState)(null), rp = (0, Zp.useRef)(null);
      (0, Zp.useEffect)((() => {
        Bp && rp.current && rp.current.focus()
      }), [Bp]);
      const Vp = OZ.x[op].filter((pp => DZ.g[pp]));
      let vp = null;
      const Sp = [],
        Fp = Tp.flatMap((pp => {
          var op, gp;
          return null !== (op = null === (gp = OZ.d.find((op => op.id === pp))) || void 0 === gp ? void 0 : gp.actions) && void 0 !== op ? op : []
        }));
      for (const Zp of Fp) {
        if (Zp === op) continue;
        const pp = OZ.x[Zp];
        for (const op of pp) Vp.includes(op) && Sp.push(Dp(OZ.A[Zp].translationKey, OZ.A[Zp].params))
      }
      Sp.length > 0 && (vp = Dp("controls:sharedBindingsWarning") + " ", vp += Sp.join(", "));
      const Ap = () => {
          Ip(!1), Cp(null), jp("controls:clickToEnterNewBinding"), Up(null)
        },
        yp = () => "BindingInput_" + op;
      return (0, Rp.jsxs)(fo.b, {
        level: 3,
        surface: "panel",
        className: dp()("ControlRow", {
          WarningBorder: null !== vp
        }),
        children: [(0, Rp.jsxs)("div", {
          className: "ControlRowInner",
          children: [(0, Rp.jsxs)("div", {
            className: "ControlName",
            children: [Dp(OZ.A[op].translationKey, OZ.A[op].params), zp && ap && (0, Rp.jsx)(IZ.b, {
              glyph: ap,
              className: "ControlPadGlyph"
            })]
          }), (0, Rp.jsxs)("div", {
            className: "ControlBindingsContainer",
            children: [(0, Rp.jsxs)("div", {
              className: "ControlBindingsList",
              children: [Vp.map((pp => (0, Rp.jsxs)("div", {
                className: "ControlBinding",
                children: [(0, Rp.jsx)("div", {
                  children: (0, OZ.k)(pp)
                }), (0, Rp.jsx)("div", {
                  className: "ControlBindingRemoveIcon",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    const Zp = (0, OZ.D)(op, pp);
                    Zp.isError() ? Up(Zp.asError().message) : Up(null), gp()
                  },
                  children: "\xd7"
                })]
              }, pp))), !Bp && (0, Rp.jsx)("div", {
                className: "ControlBinding ControlBindingAdd",
                onClick: () => {
                  Ip(!0), Up(null)
                },
                children: (0, Rp.jsx)("div", {
                  className: "ControlBindingAddIcon",
                  children: "+"
                })
              })]
            }), Bp && (0, Rp.jsxs)("div", {
              className: "ControlBindingAddInput",
              children: [(0, Rp.jsxs)("div", {
                className: "InputContainer",
                children: [(0, Rp.jsx)("div", {
                  className: "InputOverlay",
                  children: qp ? (0, OZ.k)(qp) : (0, Rp.jsx)("div", {
                    className: "InputOverlayPlaceholder",
                    children: Dp(bp)
                  })
                }), (0, Rp.jsx)("input", {
                  ref: rp,
                  id: yp(),
                  "data-pad-no-osk": !0,
                  defaultValue: "",
                  onKeyDown: pp => {
                    if ("Escape" === pp.code) return Ap(), pp.preventDefault(), void pp.stopPropagation();
                    const op = pp.code;
                    DZ.c.includes(op) ? (Up(null), Cp(op)) : (Up("controls:keyIsReserved"), Cp(null)), pp.preventDefault(), pp.stopPropagation()
                  },
                  onMouseDown: pp => {
                    const op = "Mouse" + (pp.button + 1);
                    document.activeElement && document.activeElement.id === yp() ? DZ.c.includes(op) ? (Up(null), Cp(op)) : (Up("controls:keyIsReserved"), Cp(null)) : jp("controls:enterNewBinding"), pp.stopPropagation()
                  },
                  onBlur: () => {
                    jp("controls:clickToEnterNewBinding")
                  }
                })]
              }), (0, Rp.jsx)(Op.d, {
                onPointerDown: pp => {
                  pp.preventDefault()
                },
                onClick: () => {
                  (0, OZ.c)(op, qp), gp(), Ap()
                },
                className: "ControlBindingAddButton",
                disabled: null === qp,
                children: Dp("general:add")
              }), (0, Rp.jsx)("div", {
                className: "ControlBindingAddCancel",
                onClick: () => {
                  Ap()
                },
                children: "\xd7"
              })]
            }), ip && (0, Rp.jsx)("div", {
              className: "ControlBindingError",
              children: Dp(ip)
            })]
          })]
        }), vp && (0, Rp.jsx)("div", {
          className: "ControlRowWarning",
          children: vp
        })]
      })
    }
    gp(38071);
    var sZ = gp(38078),
      JZ = gp(38084),
      LZ = gp(38096),
      kZ = gp(38108),
      MZ = gp(38121),
      nZ = gp(38127),
      XZ = gp(38140);
    let mZ = "sky";

    function WZ(pp) {
      let {
        showing: op
      } = pp;
      const {
        t: gp
      } = (0, lp.D)(), {
        isTouchScreen: Tp,
        gameState: Dp,
        clientEscMenuOptions: ap
      } = (0, zp.m)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), Bp = (0, XZ.h)(), [Ip, bp] = (0, Zp.useState)(mZ), jp = pp => {
        mZ = pp, bp(pp)
      }, [qp, Cp] = (0, Zp.useState)(!1);
      return (0, Zp.useEffect)((() => {
        op || Cp(!1)
      }), [op]), (0, Rp.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, Rp.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, Rp.jsx)(MZ.d, {
            className: "CrosshairPreviewStage",
            settings: Bp,
            touch: Tp,
            backdrop: Ip,
            label: gp("crosshairSettings:preview"),
            children: (0, Rp.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, Rp.jsx)(kZ.c, {
                backdrop: Ip,
                onChange: jp
              }), (0, Rp.jsxs)(Op.Y, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Cp(!0)
                },
                children: [(0, Rp.jsx)(Vp.e, {
                  name: "expand"
                }), " ", gp("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, Rp.jsx)("div", {
          className: "SettingBox",
          children: (0, Rp.jsx)(kZ.f, {
            settings: Bp,
            touch: Tp,
            backdrop: Ip,
            onChange: XZ.c
          })
        }), (0, Rp.jsx)(nZ.e, {
          settings: Bp,
          onChange: XZ.c
        }), Tp && (0, Rp.jsx)(jZ.c, {
          note: (0, sZ.g)(Tp, ap.touchActionButtons) ? gp("crosshairSettings:touchNote") : void 0
        }), (0, Rp.jsx)(JZ.d, {
          settings: Bp,
          onChange: XZ.c
        }), qp && (0, Rp.jsx)(LZ.b, {
          settings: Bp,
          touch: Tp,
          backdrop: Ip,
          onBackdrop: jp,
          inGame: "inGame" === Dp,
          onChange: XZ.c,
          onClose: () => {
            Cp(!1)
          }
        })]
      })
    }
    var cZ = gp(1903),
      GZ = gp(7625),
      wZ = gp(38147),
      PZ = gp(1946),
      HZ = gp(2550);
    const uZ = {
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
        icon: gp(4970).e,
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
      jb: {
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

    function YZ() {
      return Promise.all([gp.e(104), gp.e(176), gp.e(175), gp.e(171), gp.e(346)]).then((() => gp(44598))).then((pp => ({
        default: pp.LegacyShaderPackCategory
      })), (pp => (console.error("Failed to load the shader pack settings", pp), {
        default: xZ
      })))
    }

    function xZ() {
      const {
        t: pp
      } = (0, lp.D)();
      return (0, Rp.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: pp("shaderPack:tabLoadFailed")
      })
    }
    var QZ = gp(923);
    const EZ = /party\s*voice/i;
    let hZ = !1;

    function tZ(pp) {
      return Object.keys(pp).some((pp => pp.startsWith("__reactFiber$")))
    }
    const eZ = ".LegacyMenuSideBarBody, .MenuSideBarSection";

    function fZ(pp) {
      var op;
      return (null !== (op = pp.textContent) && void 0 !== op ? op : "").replace(/\s+/g, " ").trim()
    }

    function KZ(pp) {
      for (const op of function(pp) {
          const op = new Set;
          for (const gp of pp.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) op.add(gp);
          for (const gp of [pp, ...pp.querySelectorAll(eZ)])
            for (const pp of gp.children) op.add(pp);
          return [...op]
        }(pp))
        if (!tZ(op) || !op.matches(eZ) && EZ.test(fZ(op))) return op;
      return null
    }

    function NZ(pp) {
      return pp.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const pT = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function oT(pp) {
      const op = document.createTreeWalker(pp, NodeFilter.SHOW_TEXT, {
        acceptNode: pp => {
          var op, gp;
          return pT.has(null !== (op = null === (gp = pp.parentElement) || void 0 === gp ? void 0 : gp.tagName.toUpperCase()) && void 0 !== op ? op : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let zp = op.nextNode(); null !== zp; zp = op.nextNode()) {
        var gp;
        const pp = (null !== (gp = zp.textContent) && void 0 !== gp ? gp : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== pp) {
          var Zp, Tp;
          return (null !== (Zp = null === (Tp = pp.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Tp ? void 0 : Tp[0]) && void 0 !== Zp ? Zp : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function gT(pp, op) {
      const gp = NZ(op).slice(0, 40) || "blank";
      return `${(NZ(pp.toLowerCase())||"none").slice(0,Math.max(23,QZ.ob-1-gp.length))}:${gp}`.slice(0, QZ.ob)
    }
    var ZT = gp(37829),
      TT = (gp(38161), gp(37822)),
      zT = gp(2167),
      OT = gp(4904),
      DT = gp(38166),
      aT = gp(38172),
      BT = gp(38176),
      IT = gp(38185);

    function lT(pp, op, gp) {
      return pp.attachmentsRefused && op > 0 ? "feedback:sentWithoutAttachments" : pp.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : aT.w[gp]
    }

    function bT(pp) {
      let {
        shown: op,
        onSent: gp
      } = pp;
      const {
        t: Tp
      } = (0, lp.D)(), {
        gameState: Dp
      } = (0, zp.m)(["gameState"]), ap = (0, TT.l)(), [Bp] = (0, Zp.useState)(DT.l), {
        opened: Ip
      } = Bp, [bp, jp] = (0, Zp.useState)(Ip.kind), [qp, Cp] = (0, Zp.useState)(Ip.categories), [ip, Up] = (0, Zp.useState)(Ip.severities), [rp, dp] = (0, Zp.useState)(Ip.text), [Vp, vp] = (0, Zp.useState)(Ip.game), [Sp, Fp] = (0, Zp.useState)([]), [Ap, yp] = (0, Zp.useState)(!1), [sp, Jp] = (0, Zp.useState)(null), [Lp, kp] = (0, Zp.useState)(0), Mp = (0, Zp.useRef)(!0), np = (0, Zp.useRef)(op);
      np.current = op;
      const Xp = (0, Zp.useRef)(!1),
        mp = (0, Zp.useRef)(Ip);
      mp.current = {
        kind: bp,
        categories: qp,
        severities: ip,
        text: rp,
        game: Vp
      }, (0, Zp.useEffect)((() => () => {
        Mp.current = !1, Xp.current || (0, DT.p)(mp.current, Bp)
      }), [Bp]);
      const Wp = "bug" === bp,
        cp = qp[bp],
        Gp = ip[bp],
        wp = rp.trim(),
        Pp = wp.length >= ap.minTextLength,
        Hp = null !== cp && Pp && !Ap,
        Yp = "inGame" !== Dp,
        xp = (0, BT.d)(),
        Qp = (0, aT.s)(ap),
        Ep = async () => {
          if (null === cp || !Hp) return;
          yp(!0), Jp(null);
          const pp = Vp.trim(),
            op = {
              kind: bp,
              category: cp,
              ...null === Gp ? {} : {
                severity: Gp
              },
              text: wp,
              files: Sp,
              ...Yp && "" !== pp ? {
                game: pp
              } : {}
            },
            Zp = mp.current;
          let Tp;
          Xp.current = !0, (0, DT.s)(Zp, Bp.owner);
          try {
            Tp = await (0, TT.q)(op)
          } catch (Op) {
            console.warn("The feedback form's report threw", Op), Tp = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === Tp.ok) return (0, DT.e)(Zp), zT.i.showMessage({
            translationKey: lT(Tp, Sp.length, bp)
          }), void gp();
          if (!Mp.current || !np.current) {
            const pp = "disabled" === Tp.reason ? "feedback:disabled" : (0, DT.h)(Zp) ? "feedback:failedKept" : "feedback:failed";
            zT.i.showMessage({
              translationKey: pp
            })
          }
          if (!Mp.current) return;
          const zp = function(pp, op) {
            switch (pp.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return (0, aT.u)(pp.refusal, op);
              default:
                return "feedback:failed"
            }
          }(Tp, ap);
          Xp.current = !1, yp(!1), Jp(zp)
        }, hp = Wp ? TT.f.map((pp => ({
          value: pp,
          label: Tp(aT.f[pp])
        }))) : TT.i.map((pp => ({
          value: pp,
          label: Tp(aT.k[pp])
        })));
      return (0, Rp.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, Rp.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: Ap,
          children: (0, Rp.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, Rp.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, Rp.jsx)(OT.d, {
                className: "PlayerFeedbackKind",
                ariaLabel: Tp("feedback:title"),
                options: TT.j.map((pp => ({
                  value: pp,
                  label: Tp(aT.o[pp])
                }))),
                value: bp,
                onChange: jp
              })
            }), (0, Rp.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Rp.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Tp("feedback:type")
              }), (0, Rp.jsx)(Sg.d, {
                options: hp,
                value: null !== cp && void 0 !== cp ? cp : "",
                placeholder: Tp("feedback:chooseType"),
                disabled: Ap,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: pp => {
                  if (Wp && "social" === pp.value) return kp(Lp + 1), void(0, IT.e)(Dp);
                  Cp(Wp ? {
                    ...qp,
                    bug: pp.value
                  } : {
                    ...qp,
                    feedback: pp.value
                  })
                }
              }, `${bp}-${Lp}`)]
            }), (0, Rp.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Rp.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Tp(aT.B[bp])
              }), (0, Rp.jsx)(OT.d, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Tp(aT.B[bp]),
                options: TT.n.map((pp => ({
                  value: pp,
                  label: Tp(aT.y[bp][pp])
                }))),
                value: Gp,
                onChange: pp => {
                  Up({
                    ...ip,
                    [bp]: pp
                  })
                }
              })]
            }), Yp && (0, Rp.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Rp.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Tp("general:game")
              }), (0, Rp.jsx)(Uo.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: Ip.game,
                placeholderText: Tp("feedback:gamePlaceholder"),
                ariaLabel: Tp("feedback:gamePlaceholder"),
                onValueChange: vp
              })]
            }), (0, Rp.jsx)(Uo.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: ap.maxTextLength,
              defaultValue: Ip.text,
              placeholderText: Tp(aT.i[bp]),
              ariaLabel: Tp(aT.i[bp]),
              onValueChange: dp
            }), (0, Rp.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, Rp.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Pp && Tp("feedback:tooShort", Qp), Pp && null === cp && Tp("feedback:chooseTypeToSend")]
              }), (0, Rp.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${rp.length} / ${ap.maxTextLength}`
              })]
            }), xp && (0, Rp.jsx)(BT.c, {
              files: Sp,
              onChange: Fp,
              limits: ap,
              disabled: Ap
            }), Wp && (0, Rp.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Tp("feedback:playerReportNote")
            })]
          })
        }), null !== sp && (0, Rp.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Tp(sp, Qp)
        }), (0, Rp.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, Rp.jsx)(Op.d, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              Ep()
            },
            disabled: !Hp,
            loading: Ap,
            children: Tp("feedback:send")
          })
        })]
      })
    }

    function jT(pp) {
      let {
        showing: op
      } = pp;
      const [gp, Tp] = (0, Zp.useState)(0);
      return (0, Zp.useEffect)((() => {
        op && (0, ZT.b)()
      }), [op]), (0, Rp.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Rp.jsx)(bT, {
          shown: op,
          onSent: () => {
            Tp((pp => pp + 1))
          }
        }, gp)
      })
    }
    var qT = gp(37813);
    const CT = (0, Zp.lazy)((() => gp.e(339).then((() => gp(43445))).then((pp => ({
        default: pp.BloxdInformation
      }))))),
      iT = (0, Zp.lazy)(YZ);

    function UT(pp) {
      return pp ? "general" : "account"
    }
    const rT = new Map,
      dT = (0, Zp.memo)((function(pp) {
        let {
          show: op,
          setBeforeResumeCallback: gp
        } = pp;
        (0, jo.c)();
        const {
          gameState: Tp,
          openSettingsCategory: Dp
        } = (0, zp.m)(["gameState", "openSettingsCategory"]), {
          userContext: ap
        } = (0, cp.d)(), {
          t: Bp
        } = (0, lp.D)(), Ip = (0, Bo.d)(), jp = (0, qT.e)(), qp = (0, bo.h)("minChunkAddDist"), ip = "inGame" === Tp, [Up, rp] = (0, Zp.useState)(UT(ip)), [dp, vp] = (0, Zp.useState)(null), [Sp, Fp] = (0, Zp.useState)([]), Ap = (0, Zp.useRef)(function() {
          const pp = new Date,
            op = 6 * (pp.getMonth() + pp.getDate()) % Cp.E.length;
          return [...Cp.E, ...Cp.E].slice(op, op + 6)
        }()), yp = (0, Zp.useRef)(null), sp = (0, Zp.useRef)(null), Jp = (0, PZ.h)(cZ.j, (0, cZ.c)()), Lp = Object.keys(uZ).filter((pp => {
          switch (pp) {
            case "replayViewer":
              return ip;
            case "developerTools":
              return (0, Io.f)(ap);
            case "texturePack":
              return Wp.featureFlags.settings.canChangeTexturePack;
            case "jb":
              return Wp.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return Wp.featureFlags.useSocialFeatures || null !== ap.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== bp.siteUsed;
            case "controller":
              return Wp.featureFlags.useControllerSupport && (Jp || "controller" === Up);
            case "feedback":
              return jp;
            default:
              return !0
          }
        }));
        (0, PZ.f)("toggleFullCoordinateOverlay", (() => {
          const pp = (0, fg.g)("showCoordinates") && (0, fg.g)("showChunkCoordinates") && (0, fg.g)("showFPS");
          (0, fg.j)("showCoordinates", !pp), (0, fg.j)("showChunkCoordinates", !pp), (0, fg.j)("showFPS", !pp), Ip()
        })), (0, PZ.f)("updatedChunkLoadDist", (() => {
          Ip()
        })), (0, Zp.useEffect)((() => {
          if (vp(null), null === zp.b.get("openSettingsCategory")) {
            const pp = (0, kp.j)() ? rT.get(ip) : void 0;
            rp(pp && Lp.includes(pp) ? pp : UT(ip))
          }
        }), [op]), (0, Zp.useEffect)((() => {
          if (op && sp.current) return function(pp) {
            if (hZ) return () => {};
            let op = null,
              gp = null;
            const Zp = () => {
                var pp;
                null !== gp && (clearTimeout(gp), gp = null), null === (pp = op) || void 0 === pp || pp.disconnect(), op = null
              },
              Tp = () => {
                const op = KZ(pp);
                null !== op && (hZ = !0, Zp(), (0, Ep.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: gT(window.location.hostname, oT(op))
                }))
              };
            return gp = setTimeout((() => {
              gp = null, Tp(), hZ || (op = new MutationObserver(Tp), op.observe(pp, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), Zp
          }(sp.current)
        }), [op]), (0, Zp.useEffect)((() => {
          null !== Dp && (rp(Dp), rT.set(ip, Dp), zp.b.set({
            openSettingsCategory: null
          }))
        }), [Dp, ip]), (0, Zp.useLayoutEffect)((() => {
          yp.current && (yp.current.scrollTop = 0)
        }), [Up, op]), (0, Zp.useEffect)((() => {
          "updateLog" === Up && (0, io.e)().then(Fp)
        }), [Up]), (0, Zp.useEffect)((() => {
          if ((0, Eg.G)(qp)) return;
          const [pp, op] = (0, zZ.f)(), [gp, Zp] = (0, Pg.b)(qp), Tp = (0, HZ.c)(qp[0], pp, gp), zp = (0, HZ.c)(qp[1], op, Zp);
          qo.gameBridge.send("setChunkAddDistance", {
            horizontal: Tp,
            vertical: zp
          })
        }), [qp]);
        const Mp = (0, Zp.useCallback)((async () => {
          dp && (await dp(), vp(null))
        }), [dp]);

        function np() {
          To.b.close()
        }
        return (0, Zp.useEffect)((() => {
          gp((() => Mp))
        }), [Mp, gp]), (0, Rp.jsxs)("div", {
          className: "LegacySettingsMenu Menu",
          style: op ? {} : {
            display: "none"
          },
          children: [(0, Rp.jsx)(ao, {
            columnRef: sp,
            shown: op,
            items: Lp.map((pp => {
              const op = uZ[pp].icon;
              return {
                id: pp,
                faIcon: "string" === typeof op ? op : void 0,
                iconElement: "string" === typeof op ? void 0 : (0, Rp.jsx)(op, {}),
                title: Bp(uZ[pp].displayName),
                redDot: !1
              }
            })),
            selectedItemId: Up,
            onClick: pp => {
              !async function(pp) {
                await Mp(), rp(pp), rT.set(ip, pp)
              }(pp)
            }
          }), (0, Rp.jsxs)("div", {
            ref: yp,
            className: "MenuBody SettingsMenuRight",
            children: ["account" === Up && (0, Rp.jsx)(dg, {
              showing: op,
              inGame: ip
            }), "general" === Up && (0, Rp.jsx)(Jg, {
              inGame: ip
            }), "audio" === Up && (0, Rp.jsx)(Lg, {}), "notifications" === Up && (0, Rp.jsx)(wg, {}), "graphics" === Up && (0, Rp.jsx)(TZ, {
              minChunkAddDist: null !== qp && void 0 !== qp ? qp : [2, 2],
              getValue: fg.g,
              onChange: fg.j,
              setApplySettingsCallback: vp
            }), "controls" === Up && (0, Rp.jsx)(FZ, {}), "crosshair" === Up && (0, Rp.jsx)(WZ, {
              showing: op
            }), "controller" === Up && Wp.featureFlags.useControllerSupport && (0, Rp.jsx)(bZ.b, {}), Wp.featureFlags.settings.canChangeTexturePack && "texturePack" === Up && (0, Rp.jsx)(GZ.c, {}), Wp.featureFlags.settings.canUseShaderPacks && "jb" === Up && (0, Rp.jsx)(Zp.Suspense, {
              fallback: null,
              children: (0, Rp.jsx)(iT, {
                setApplySettingsCallback: vp
              })
            }), "updateLog" === Up && (0, Rp.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Rp.jsx)("div", {
                className: "UpdateLogsContainer",
                children: Sp.map(((pp, op) => (0, Rp.jsx)(Co.c, {
                  updateLog: pp,
                  index: op,
                  close: np
                }, op)))
              })
            }), "information" === Up && (0, Rp.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Rp.jsx)(Zp.Suspense, {
                fallback: null,
                children: (0, Rp.jsx)(CT, {})
              })
            }), "alternativeDomains" === Up && (0, Rp.jsxs)("div", {
              className: "SettingsMenuRightInner",
              children: [(0, Rp.jsx)("div", {
                className: "AlternativeDomainsTitle",
                children: Bp("settingsMenu:unblockedDomainsDescription")
              }), (0, Rp.jsx)("div", {
                className: "AlternativeDomainsList",
                children: Ap.current.map((pp => (0, Rp.jsxs)(Op.d, {
                  onClick: () => {
                    window.open(`https://${pp}`)
                  },
                  children: [(0, Rp.jsx)(Vp.e, {
                    name: "arrow-up-right-from-square"
                  }), " ", pp]
                }, pp)))
              })]
            }), "replayViewer" === Up && (0, Rp.jsx)(wZ.b, {}), "developerTools" === Up && (0, Rp.jsx)("div", {
              className: "SettingsMenuRightInner",
              children: (0, Rp.jsx)(Ro, {
                setApplySettingsCallback: vp
              })
            }), "feedback" === Up && (0, Rp.jsx)(jT, {
              showing: op
            }), null !== dp && (0, Rp.jsx)("div", {
              className: "SettingsMenuRightFooter",
              children: (0, Rp.jsx)(Op.d, {
                className: "SettingsMenuRightFooterButton",
                onClick: Mp,
                children: Bp("general:apply")
              })
            })]
          })]
        })
      }));
    var VT = gp(4768),
      vT = gp(3254);
    const ST = (0, Zp.lazy)((() => (0, VT.b)((pp => pp.loadCharacterCustomisationUI()), (pp => pp.CharacterCustomisationUI))));

    function RT(pp) {
      var op, gp, Tp;
      let {
        show: zp
      } = pp;
      const {
        userContext: Op
      } = (0, cp.d)(), Dp = (0, Xp.usePurchasesAllowed)(), ap = (0, Zp.useRef)(null);
      var Bp, Ip;
      Op !== Ao.NULL_USER_CONTEXT && (null === (op = ap.current) || void 0 === op ? void 0 : op.whamm) !== Op.whamm && (ap.current = {
        whamm: Op.whamm,
        mountKey: (null !== (Bp = null === (Ip = ap.current) || void 0 === Ip ? void 0 : Ip.mountKey) && void 0 !== Bp ? Bp : -1) + 1
      });
      const [lp, bp] = (0, Zp.useState)("characters"), [jp, qp] = (0, Zp.useState)({
        tab: "characters",
        seq: 0
      }), ip = pp => {
        qp((op => ({
          tab: pp,
          seq: op.seq + 1
        })))
      };
      (0, PZ.f)("openCustomisationTab", ip);
      const Up = null !== (0, Zo.g)(),
        rp = Op.getOwnedCosmeticPacks(),
        dp = Cp.Pb.filter((pp => "pet" === pp || "aura" === pp || "hands" === pp || "walk" === pp ? Up || (0, vT.t)(pp).some((op => op !== `${pp}_none` && (0, vT.K)(pp, op, rp))) : "cape" !== pp && "nameColour" !== pp || ((0, Go.e)(Op.getPlayerRanks()) || Dp || "cape" === pp && (0, vT.t)(pp).some((op => !(0, vT.z)(pp, op) && (0, vT.K)(pp, op, rp)))))).join(),
        Vp = (0, Zp.useMemo)((() => dp.split(",")), [dp]);
      if (!zp) return null;
      const vp = Vp.map((pp => ({
        id: pp,
        faIcon: Cp.L[pp],
        title: Cp.M[pp],
        redDot: !1
      })));
      return (0, Rp.jsxs)("div", {
        className: "Menu LegacyCharCustomisation",
        children: [(0, Rp.jsx)(ao, {
          items: vp,
          selectedItemId: lp,
          onClick: pp => {
            ip(pp)
          }
        }), (0, Rp.jsx)("div", {
          className: "MenuBody",
          children: (0, Rp.jsx)(Zp.Suspense, {
            fallback: (0, Rp.jsx)("div", {
              className: "CharacterCustomisationLoading",
              children: (0, Rp.jsx)(ro.d, {})
            }),
            children: (0, Rp.jsx)(ST, {
              sections: Vp,
              jump: jp,
              onSectionShown: bp
            }, null !== (gp = null === (Tp = ap.current) || void 0 === Tp ? void 0 : Tp.mountKey) && void 0 !== gp ? gp : 0)
          })
        })]
      })
    }
    var FT = gp(38307),
      AT = gp(4253);
    const yT = (0, Zp.lazy)((() => Promise.resolve().then((() => gp(6892))).then((pp => pp.inGameUiLoaded().then((() => gp.e(141).then((() => gp(44602))).then((pp => ({
        default: pp.LegacyLobbyLeaderboard
      }))))))))),
      sT = (0, Zp.lazy)((() => Promise.all([gp.e(312), gp.e(342), gp.e(347)]).then((() => gp(44611))).then((pp => ({
        default: pp.LegacyLobbyManageView
      })))));

    function JT(pp) {
      let {
        show: op
      } = pp;
      return op ? (0, Rp.jsx)(LT, {}) : null
    }

    function LT() {
      const pp = (0, AT.e)();
      return (0, Rp.jsxs)(Rp.Fragment, {
        children: [(0, Rp.jsx)(FT.d, {}), (0, Rp.jsxs)(Zp.Suspense, {
          fallback: (0, Rp.jsx)("div", {
            className: "CharacterCustomisationLoading",
            children: (0, Rp.jsx)(ro.d, {})
          }),
          children: [pp && (0, Rp.jsx)(sT, {
            leaderboard: (0, Rp.jsx)(yT, {})
          }), !pp && (0, Rp.jsx)(yT, {})]
        })]
      })
    }
    gp(4572), gp(38338);
    var kT = gp(2067),
      MT = gp(4157),
      nT = gp(4596),
      XT = gp(4613),
      mT = gp(4544),
      WT = gp(1958),
      cT = gp(4728),
      GT = gp(4604),
      wT = gp(4910),
      PT = gp(3279),
      HT = gp(5099),
      uT = gp(3273),
      YT = gp(38342),
      xT = gp(3176),
      QT = gp(5085),
      ET = gp(5112),
      hT = gp(5056),
      tT = gp(38345),
      eT = gp(38407),
      fT = gp(4747),
      KT = gp(38412),
      NT = gp(4515),
      pz = gp(38423),
      oz = gp(38447);
    const gz = {
        kind: "board"
      },
      Zz = {
        display: "none"
      };
    let Tz = !1;
    (0, sp.q)(XT.prefetchBillingOfferings);
    const zz = (0, Zp.memo)((function(pp) {
      var op;
      let {
        show: gp
      } = pp;
      const {
        t: Tp
      } = (0, lp.D)(), {
        userContext: Op
      } = (0, cp.d)(), Dp = (0, Xp.usePurchasesAllowed)(), ap = Op !== Ao.NULL_USER_CONTEXT, Bp = (0, HT.m)(Op, gp), [Ip, bp] = (0, jo.c)(), {
        page: jp,
        urlMode: qp,
        goTo: Cp
      } = (0, uT.h)(), ip = function(pp) {
        return "superRank" === pp.kind ? "superRank" : "pack" === pp.kind ? pp.pack : null
      }(jp), {
        gameState: Up
      } = (0, zp.m)(["gameState"]), rp = null !== (0, zo.t)((0, To.h)()), Vp = "landingPage" === Up;
      (0, YT.d)(gp && rp && Vp, "pack" === jp.kind), (0, Qo.f)(gp), (0, Zp.useEffect)((() => {
        rp && (0, XT.prefetchBillingOfferings)()
      }), [rp]), (0, Zp.useEffect)((() => {
        rp && !gp && Vp && (0, xT.y)()
      }), [rp, gp, Vp]);
      const [vp, Sp] = (0, Zp.useState)(0), [Fp, Ap] = (0, Zp.useState)(null), [yp, Jp] = (0, Zp.useState)(null), [Lp, kp] = (0, Zp.useState)(null), [Mp, np] = (0, Zp.useState)(null), [mp, Wp] = (0, Zp.useState)(0), Gp = (0, Zp.useRef)(null), wp = (0, Zp.useRef)(null), [Pp, Hp] = (0, Zp.useState)(!1), Yp = (0, Zp.useRef)(null), xp = (0, Zp.useRef)(null), Qp = (0, Zp.useRef)(null), hp = (0, Zp.useRef)(!1), tp = (0, sp.C)(), ep = (0, Zp.useRef)(0);

      function fp() {
        Sp((pp => pp + 1))
      }(0, Zp.useEffect)((() => {
        if (gp) {
          if (Tz = !0, (0, sp.k)(), tp && tp.seq !== ep.current) {
            var pp;
            ep.current = tp.seq, "loginResume" !== tp.source && (0, sp.v)();
            const op = (0, sp.c)(tp);
            qp || Cp(op), np(null !== (pp = tp.highlight) && void 0 !== pp ? pp : null);
            const gp = "newPlayerDeal" === tp.source || "loginResume" === tp.source && void 0 !== tp.highlight && (0, NT.f)(Op).includes(tp.highlight);
            Wp((pp => gp ? pp + 1 : 0)), Jp(null), "gift" === tp.mode && tp.giftRecipientName ? Bp.choose(tp.giftRecipientName, "prefilled") : Bp.clear(), "gift" !== tp.mode || tp.giftRecipientName || fp()
          }
        } else Wp(0)
      }), [gp, tp]), (0, sp.z)(gp, tp, (pp => {
        (0, Ep.reportAnalyticsClick)({
          id: "store.open",
          value: pp
        })
      }));
      const Kp = (0, NT.T)(),
        Np = null !== Mp && null === Kp && null === (0, NT.g)((0, NT.c)(Op)) && (0, NT.f)(Op).includes(Mp);
      (0, Zp.useEffect)((() => {
        if (!Mp) return;
        const pp = setTimeout((() => {
          np(null)
        }), Np ? 15e3 : 4e3);
        return () => {
          clearTimeout(pp)
        }
      }), [Mp, Np]), (0, Zp.useLayoutEffect)((() => {
        if (!gp) return xp.current = null, void(Qp.current = null);
        var pp, op;
        if (ip) return xp.current = ip, void(null === (pp = wp.current) || void 0 === pp || null === (op = pp.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === op || op.focus());
        const Zp = Gp.current;
        if (Zp && xp.current) {
          const pp = Qp.current;
          null !== pp && (Zp.scrollTop = pp);
          const op = Zp.querySelector(`[data-store-item="${xp.current}"]`);
          if (op) {
            const gp = op.getBoundingClientRect(),
              Tp = Zp.getBoundingClientRect();
            op.focus({
              preventScroll: null !== pp && gp.bottom > Tp.top && gp.top < Tp.bottom
            })
          }
          xp.current = null
        }
      }), [ip, gp]), (0, Zp.useEffect)((() => {
        Jp(null)
      }), [Bp.query, ip]), (0, Zp.useEffect)((() => {
        if (!Lp) return;
        const pp = setTimeout((() => {
          kp(null)
        }), 8e3);
        return () => {
          clearTimeout(pp)
        }
      }), [Lp]);
      const po = Op.superRankInfo,
        oo = Op.getOwnedCosmeticPacks(),
        go = (0, PT.o)(Bp.query),
        Zo = (0, PT.g)({
          mode: go,
          playerKnown: ap,
          superRankInfo: po,
          soldTierId: (0, wo.u)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: oo,
          packs: kT.v,
          recipient: Bp.recipient
        }),
        Oo = Op.isLoggedIn();
      (0, Zp.useEffect)((() => {
        if (!Oo || !gp) return;
        const pp = (0, NT.f)(Op),
          op = (0, sp.v)((op => !0 !== op.newPlayerDeal && !pp.includes(op.item))),
          Zp = op && (0, PT.k)(op, kT.v);
        op && Zp && ((0, Ep.reportAnalyticsClick)({
          id: "store.login_resume",
          value: op.item
        }), (0, sp.l)(Zp))
      }), [Oo, gp]);
      const Do = gp && "gift" === go,
        ao = (0, Zp.useRef)(Do);
      ao.current = Do;
      const Bo = "none" !== Bp.recipient.status,
        Io = (0, Zp.useRef)(!1);
      (0, Zp.useEffect)((() => {
        Do ? Bo && !Io.current && (Io.current = !0, (0, oz.d)((() => ao.current))) : Io.current = !1
      }), [Do, Bo]);
      const bo = (0, PT.s)({
        superRankDaysLeft: Zo.superRankDaysLeft,
        openedThisSession: Tz || gp,
        seenNewItems: (0, sp.j)()
      });
      (0, Zp.useEffect)((() => {
        (0, sp.r)(bo)
      }), [bo]);
      const qo = "self" === go,
        Co = (0, KT.d)(gp, gp && qo && "board" === jp.kind);
      if (!gp || !Dp) return Pp && Hp(!1), null;
      const io = bp > Ip && Ip <= 700,
        Uo = !io && bp <= 420,
        ro = "gift" === go ? (0, PT.j)(Bp.recipient) : null,
        Vo = null !== Fp,
        vo = "gift" === go ? {
          name: ro,
          cosmetics: Bp.recipientCosmetics,
          gift: !0
        } : {
          name: ap && Op.getPlayerName() || null,
          cosmetics: Op.getPlayerCosmetics(),
          gift: !1
        };

      function So(pp, op) {
        (0, Ep.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${op?"gift":"self"}:${pp}`
        }), op && (Bp.recordGift(op.name, pp), Ro(op))
      }

      function Ro(pp) {
        (0, HT.i)({
          name: pp.name,
          cosmetics: pp.cosmetics
        }), Cp(gz), kp((op => {
          var gp;
          return {
            name: pp.name,
            seq: (null !== (gp = null === op || void 0 === op ? void 0 : op.seq) && void 0 !== gp ? gp : 0) + 1
          }
        }))
      }
      async function Fo(pp) {
        var op, gp;
        if (hp.current) return;
        Jp(null), np(null);
        const Zp = "gift" === go ? {
          name: (0, PT.j)(Bp.recipient),
          cosmetics: Bp.recipientCosmetics
        } : null;
        if (Zp && !Zp.name) return void fp();
        const Tp = "superRank" === pp ? (0, wo.u)(Date.now()).id : (0, MT.c)(pp),
          zp = (0, sp.i)();
        hp.current = !0;
        const Op = await (0, GT.h)(Tp, null !== (op = null === Zp || void 0 === Zp ? void 0 : Zp.name) && void 0 !== op ? op : null, Lo.g, zp);
        if (hp.current = !1, !Op) return;
        Ap(pp);
        const Dp = await mT.premiumCurrencyWalletStore.purchase(Tp, null !== (gp = null === Zp || void 0 === Zp ? void 0 : Zp.name) && void 0 !== gp ? gp : null, Op, zp);
        if (Ap(null), Dp) return Dp === nT.d.rankTierNotSold && (0, Qo.c)(Tp), void Jp(Dp);
        So(pp, Zp), Zp ? (0, wT.g)(Op) : (0, fT.b)(Tp)
      }
      const yo = dp()("Store LegacyStore", {
        StoreGift: "gift" === go,
        StorePortrait: io,
        StoreCompact: Uo
      });
      let so = null;
      if ("pack" === jp.kind) {
        const pp = jp.pack,
          op = Zo.packs.find((op => op.pack === pp)),
          gp = "error" === Bp.recipient.status ? Bp.recipient.error : null,
          Zp = null !== yp && void 0 !== yp ? yp : gp;
        so = (0, Rp.jsx)("div", {
          ref: wp,
          className: "CosmeticShopContainer LegacyCosmeticShopContainer",
          children: (0, Rp.jsx)(cT.d, {
            pack: pp,
            onBack: () => {
              Cp(gz)
            },
            onPurchased: () => {
              So(pp, null)
            },
            giftCta: op && (0, Rp.jsx)(hT.f, {
              state: "gift" === go ? op.state : "needsRecipient",
              item: pp,
              price: (Jo = pp, "superRank" === Jo ? (0, wo.u)(Date.now()).price : (0, MT.g)(Jo)),
              busy: Vo,
              onAct: () => {
                Fo(pp)
              },
              onNeedRecipient: () => {
                Yp.current ? Yp.current.focus() : (Cp(gz), fp())
              },
              highlight: Mp === pp
            }),
            giftNote: Zp && Tp(Zp),
            recipientInput: (0, Rp.jsx)(ET.e, {
              className: "CosmeticShopGiftRecipientInput",
              placeholderText: Tp("socialBar:enterPlayerName"),
              giftRecipient: Bp,
              inputRef: Yp,
              text: Bp.query
            }),
            onBuyForYourself: Bp.clear,
            ownedPacks: oo,
            startAsGift: "gift" === go,
            highlightCta: Mp === pp
          }, pp)
        })
      }
      var Jo;
      "superRank" === jp.kind && null !== Zo.superRank && (so = (0, Rp.jsx)("div", {
        ref: wp,
        className: dp()(yo, "StoreDetailView"),
        children: (0, Rp.jsx)(eT.b, {
          state: Zo.superRank.state,
          daysLeft: Zo.superRankDaysLeft,
          wearer: vo,
          mode: go,
          giftName: ro,
          busy: Vo,
          highlight: "superRank" === Mp,
          purchaseError: yp,
          onBack: () => {
            Cp(gz)
          },
          onChooseRecipient: () => {
            Cp(gz), fp()
          },
          onAct: () => {
            Fo("superRank")
          }
        })
      }));
      const ko = null === so;
      return ko && !Pp && Hp(!0), ko || Pp ? (0, Rp.jsxs)(Rp.Fragment, {
        children: [so, (0, Rp.jsxs)("div", {
          ref: Gp,
          className: yo,
          style: ko ? void 0 : Zz,
          onScroll: pp => {
            ko && (Qp.current = pp.currentTarget.scrollTop)
          },
          children: [(0, Rp.jsx)("div", {
            className: "StoreTopRow",
            children: (0, Rp.jsx)(QT.b, {
              selfName: ap ? Op.getPlayerName() : "",
              giftRecipient: Bp,
              suggestionsVersion: null !== (op = null === Lp || void 0 === Lp ? void 0 : Lp.seq) && void 0 !== op ? op : 0,
              pulseSignal: ko ? vp : 0,
              disabled: Vo || !ap
            })
          }), Lp && (0, Rp.jsxs)(fo.b, {
            level: 3,
            className: "StoreNotice StoreNoticeGiftSent",
            onClick: () => {
              kp(null)
            },
            children: [(0, Rp.jsx)(WT.d, {
              showSignal: Lp.seq
            }), PT.c, " ", Tp("store:giftSent", {
              name: Lp.name
            })]
          }, Lp.seq), !Lp && yp && (0, Rp.jsx)("div", {
            className: "StoreNotice StoreNoticeError",
            children: Tp(yp)
          }), qo && Co.claimFailed, (0, Rp.jsx)(tT.d, {
            layout: Zo,
            hidden: !ko,
            mountAtOnce: null !== xp.current,
            bundleGift: "gift" === go ? {
              recipientName: ro,
              lookingUp: "pending" === Bp.recipient.status,
              busy: Vo,
              onNeedRecipient: fp,
              onSent: pp => {
                (0, Ep.reportAnalyticsClick)({
                  id: "store.purchase_done",
                  value: "gift:superGems"
                }), Ro({
                  name: pp,
                  cosmetics: Bp.recipientCosmetics
                })
              }
            } : null,
            superRankTotalDays: (0, PT.t)(po),
            busy: Vo,
            highlightItem: Mp,
            onOpen: function(pp) {
              (0, Ep.reportAnalyticsClick)({
                id: "store.item_open",
                value: pp
              }), Cp((0, sp.g)(pp))
            },
            onAct: Fo,
            onNeedRecipient: fp,
            dailyDropTile: qo && Co.tile,
            rankWearer: vo,
            portrait: io,
            dealBanner: "self" === go && null !== Kp && (0, Rp.jsx)(pz.b, {
              view: Kp,
              highlight: Mp,
              scrollSignal: mp,
              onScrolledIntoView: () => {
                Wp(0)
              }
            })
          }), Co.reveal]
        })]
      }) : so
    }));
    var Oz = gp(38416);

    function Dz(pp) {
      let {
        show: op
      } = pp;
      const gp = (0, KT.d)(op, op);
      return (0, sp.z)(op && gp.shown, (0, sp.C)(), (pp => {
        (0, Kp.n)("daily_drop.store_only_open", pp)
      })), op && gp.shown ? (0, Rp.jsxs)("div", {
        className: "Store LegacyStore StoreDailyDropOnly",
        children: [gp.claimFailed, gp.tile && (0, Rp.jsxs)("div", {
          className: "StoreDailyDropOnlyTile",
          children: [gp.tile, (0, Rp.jsx)(Oz.c, {})]
        }), gp.reveal]
      }) : null
    }
    var az = gp(2153),
      Bz = gp(1847),
      Iz = gp(5213),
      lz = gp(5359),
      bz = gp(5219),
      jz = gp(5383),
      qz = gp(5366),
      Cz = gp(5412),
      iz = gp(5237),
      Uz = gp(5364),
      rz = gp(5474);

    function dz() {
      const {
        t: pp
      } = (0, lp.D)(), {
        state: op
      } = (0, iz.n)(), gp = (0, Cz.m)("loaded" === op.status ? op.recentPlayers : []), Zp = (0, Cz.p)(), Tp = "loaded" === op.status && 0 === gp.length;
      return (0, Rp.jsxs)(rz.b, {
        className: dp()("SocialMenuBox SocialMenuRecentPlayers", {
          SocialMenuBoxEmpty: Tp
        }),
        children: [(0, Rp.jsx)(qz.f, {
          label: pp("recentPlayers:title"),
          meta: "loaded" === op.status ? gp.length : void 0
        }), "loading" === op.status && (0, Rp.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, Rp.jsx)(ro.d, {})
        }), "error" === op.status && (0, Rp.jsx)("div", {
          className: "SocialMenuEmpty",
          children: pp("recentPlayers:loadFailed")
        }), Tp && (0, Rp.jsx)("div", {
          className: "SocialMenuEmpty",
          children: pp("recentPlayers:empty")
        }), gp.length > 0 && (0, Rp.jsx)("div", {
          className: "PlayerRows",
          children: (0, Rp.jsx)(Uz.d, {
            lazyLoadedClassName: "SocialMenuRecentPlayersLazy",
            observerUpdateDeps: [gp],
            children: gp.map(((pp, op) => (0, Rp.jsx)(Cz.f, {
              recentPlayer: pp,
              now: Zp,
              zIndex: gp.length - op,
              source: "recently_played"
            }, pp.preview.name)))
          })
        })]
      })
    }
    var Vz = gp(4181),
      vz = gp(3007),
      Sz = gp(3103),
      Rz = gp(2678),
      Fz = gp(5342),
      Az = gp(5336),
      yz = gp(3154),
      sz = gp(1321),
      Jz = gp(1209);

    function Lz(pp) {
      let {
        friends: op,
        loading: gp,
        followsLeader: Zp,
        showHiddenLocationWarning: Tp
      } = pp;
      const {
        t: zp
      } = (0, lp.D)(), {
        userContext: Op
      } = (0, cp.d)();
      return (0, Rp.jsxs)(rz.b, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [Tp && (0, Rp.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, Rp.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, Rp.jsx)(Vp.e, {
              name: "info-circle"
            })
          }), (0, Rp.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: zp("socialBar:locationIsHidden")
          })]
        }), (0, Rp.jsx)(qz.f, {
          label: (0, Rp.jsxs)(Rp.Fragment, {
            children: [(0, Rp.jsx)(Vp.e, {
              name: Rz.b
            }), " ", zp("socialBar:friends")]
          }),
          meta: (0, Rp.jsxs)(Rp.Fragment, {
            children: [op.length, op.length >= (0, Ko.b)(Op.getPlayerRanks()) && (0, Rp.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: zp("socialBar:limitReached")
            })]
          })
        }), gp && (0, Rp.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, Rp.jsx)(ro.d, {})
        }), !gp && 0 === op.length && (0, Rp.jsx)("div", {
          className: "SocialMenuEmpty",
          children: zp("socialBar:noFriends")
        }), !gp && op.length > 0 && (0, Rp.jsx)("div", {
          className: "PlayerRows",
          children: (0, Rp.jsx)(Uz.d, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [op],
            children: op.map(((pp, gp) => (0, Rp.jsx)(bz.i, {
              playerSocialPreview: pp,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: pp => {
                az.e.removeFriendFromState(pp)
              },
              zIndex: op.length - gp,
              children: (0, Rp.jsx)(bz.e, {
                friend: pp,
                followsLeader: Zp,
                analyticsSurface: "social_menu"
              })
            }, `${pp.name}_${pp.isError}`)))
          })
        })]
      })
    }

    function kz(pp) {
      let {
        show: op
      } = pp;
      return op ? (0, Rp.jsx)(Mz, {}) : null
    }

    function Mz() {
      const {
        t: pp
      } = (0, lp.D)(), {
        followsLeader: op,
        partyInformation: gp
      } = (0, Gp.l)(), {
        loading: Tp,
        friends: Dp,
        requests: ap,
        invites: Bp,
        sameNetwork: Ip
      } = (0, az.m)(), {
        hideSocialLocationFrom: bp
      } = (0, zp.m)(["hideSocialLocationFrom"]), jp = sz.k && (0, Ko.n)(bp), [qp, Cp] = (0, Zp.useState)(yz.j);
      (0, Zp.useEffect)((() => {
        (0, yz.c)()
      }), []);
      const ip = ap.map((pp => pp.name)),
        {
          state: Up,
          recentRequesters: rp
        } = (0, iz.n)(),
        vp = new Map([...("loaded" === Up.status ? Up.recentPlayers : []).map((pp => [pp.preview.name, pp])), ...rp.map((pp => [pp.name, pp]))]),
        Fp = (0, Jz.h)("(min-width: 600px) and (orientation: landscape)") && (0, Sp.e)() && !(0, Hp.c)(),
        Ap = (0, Rp.jsxs)(Rp.Fragment, {
          children: [(0, Rp.jsxs)(rz.b, {
            className: "SocialMenuBox SocialMenuParty",
            children: [(0, Rp.jsx)(qz.f, {
              label: pp("socialBar:party")
            }), (0, Rp.jsx)(Iz.c, {}), !(0, Hp.c)() && (0, Rp.jsx)(lz.b, {
              title: pp("socialBar:inviteFriendsToParty"),
              players: (0, lz.e)(Dp, gp),
              areFriends: !0,
              surface: "party_box",
              shownBeforeMore: 3
            })]
          }), sz.k && !Tp && Ip.length > 0 && (0, Rp.jsxs)(rz.b, {
            className: "SocialMenuBox SocialMenuSameNetwork",
            children: [(0, Rp.jsx)(qz.f, {
              label: (0, Rp.jsxs)(Rp.Fragment, {
                children: [(0, Rp.jsx)(Vp.e, {
                  name: "wifi"
                }), " ", pp("socialBar:sameNetwork")]
              }),
              meta: Ip.length
            }), (0, Rp.jsx)(jz.d, {
              players: Ip,
              friends: Dp,
              followsLeader: op
            })]
          })]
        }),
        yp = (0, Rp.jsx)(Lz, {
          friends: Dp,
          loading: Tp,
          followsLeader: op,
          showHiddenLocationWarning: jp
        });
      return (0, Rp.jsx)("div", {
        className: "SocialMenu",
        children: (0, Rp.jsxs)("div", {
          className: dp()("SocialMenuInner", {
            SocialMenuFriendsOwnColumn: Fp
          }),
          children: [Fp && (0, Rp.jsx)("div", {
            className: "SocialMenuColumn",
            children: yp
          }), (0, Rp.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [Fp && Ap, (0, Rp.jsxs)(rz.b, {
              className: "SocialMenuBox SocialMenuAddFriend",
              children: [(0, Rp.jsx)(qz.f, {
                label: pp("socialBar:addFriend")
              }), (0, Rp.jsx)(Az.c, {
                analyticsValue: "social_menu"
              }), (0, Rp.jsx)(Fz.e, {
                surface: "social_menu",
                prefetchOnMount: !0
              })]
            }), Bp.length > 0 && (0, Rp.jsxs)(rz.b, {
              className: "SocialMenuBox SocialMenuInvites",
              children: [(0, Rp.jsx)(qz.f, {
                label: pp("socialBar:invites"),
                meta: Bp.length
              }), Bp.map((op => (0, Rp.jsxs)("div", {
                className: "SocialMenuInvite",
                children: [(0, Rp.jsx)("div", {
                  className: "SocialMenuInviteIcon",
                  children: (0, Rp.jsx)(Vz.e, {
                    invite: op
                  })
                }), (0, Rp.jsx)("div", {
                  className: "SocialMenuInviteText",
                  children: (0, Rp.jsx)(Vz.i, {
                    invite: op
                  })
                }), (0, Rp.jsx)(Op.m, {
                  className: "SocialMenuInviteJoin SmallTextLight",
                  onClick: () => {
                    (0, vz.i)(op)
                  },
                  analyticsClick: (0, vz.m)(op, !0, "social_menu"),
                  children: "playRequest" === op.destination.kind ? pp("general:accept") : pp("general:join")
                }), (0, Rp.jsx)(Bz.d, {
                  tooltipInner: (0, Rp.jsx)(Rp.Fragment, {
                    children: pp("general:decline")
                  }),
                  delayShow: 0,
                  children: (0, Rp.jsx)(Op.f, {
                    className: "SocialMenuInviteDecline",
                    padDefaultFocus: "invite" === (null === qp || void 0 === qp ? void 0 : qp.kind) && qp.inviteId === op.id,
                    onClick: () => {
                      az.e.declineInvite(op.id)
                    },
                    analyticsClick: (0, vz.m)(op, !1, "social_menu"),
                    children: (0, Rp.jsx)(Vp.e, {
                      name: "xmark"
                    })
                  })
                })]
              }, op.id)))]
            }), (0, Rp.jsxs)(rz.b, {
              className: dp()("SocialMenuBox SocialMenuRequests", {
                SocialMenuBoxEmpty: !Tp && 0 === ap.length
              }),
              children: [(0, Rp.jsx)(qz.f, {
                label: (0, Rp.jsxs)(Rp.Fragment, {
                  children: [(0, Rp.jsx)(Vp.e, {
                    name: Rz.f
                  }), " ", pp("socialBar:requests")]
                }),
                meta: (0, Rp.jsxs)(Rp.Fragment, {
                  children: [ap.length, ap.length === Ko.s && (0, Rp.jsx)("span", {
                    className: "SocialSectionTitleLimit",
                    children: pp("socialBar:limitReached")
                  })]
                })
              }), Tp && (0, Rp.jsx)("div", {
                className: "SocialMenuLoading",
                children: (0, Rp.jsx)(ro.d, {})
              }), !Tp && 0 === ap.length && (0, Rp.jsx)("div", {
                className: "SocialMenuEmpty",
                children: pp("socialBar:noFriendRequests")
              }), !Tp && ap.length > 0 && (0, Rp.jsx)("div", {
                className: "PlayerRows",
                children: (0, Rp.jsx)(Uz.d, {
                  lazyLoadedClassName: "SocialMenuRequestsLazy",
                  observerUpdateDeps: [ap],
                  children: ap.map(((op, gp) => {
                    const Zp = vp.get(op.name);
                    return (0, Rp.jsxs)(bz.i, {
                      playerSocialPreview: op,
                      zIndex: ap.length - gp,
                      padDefaultFocus: (0, yz.f)(qp, op.name, gp),
                      status: Zp && (0, Rp.jsx)(Cz.b, {
                        gameNameWithVariation: Zp.gameNameWithVariation,
                        isPrivateLobby: Zp.isPrivateLobby
                      }),
                      children: [(0, Rp.jsx)(Bz.d, {
                        tooltipInner: (0, Rp.jsx)(Rp.Fragment, {
                          children: pp("general:accept")
                        }),
                        delayShow: 0,
                        children: (0, Rp.jsx)(Op.d, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Cp((0, yz.d)(ip, gp)), (0, Sz.e)(op.name, !0, {
                              source: "social_menu",
                              announceFriend: !1
                            })
                          },
                          analyticsClick: {
                            id: "social.accept_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Rp.jsx)(Vp.e, {
                            name: "check"
                          })
                        })
                      }), (0, Rp.jsx)(Bz.d, {
                        tooltipInner: (0, Rp.jsx)(Rp.Fragment, {
                          children: pp("general:decline")
                        }),
                        delayShow: 0,
                        children: (0, Rp.jsx)(Op.f, {
                          className: "FriendRequestButton",
                          onClick: () => {
                            Cp((0, yz.d)(ip, gp)), (0, Sz.e)(op.name, !1, {
                              source: "social_menu"
                            })
                          },
                          analyticsClick: {
                            id: "social.decline_friend_request",
                            value: "social_menu"
                          },
                          children: (0, Rp.jsx)(Vp.e, {
                            name: "xmark"
                          })
                        })
                      })]
                    }, `${op.name}_${op.isError}`)
                  }))
                })
              })]
            }), (0, Rp.jsx)(dz, {})]
          }), !Fp && (0, Rp.jsxs)("div", {
            className: "SocialMenuColumn",
            children: [Ap, yp]
          })]
        })
      })
    }
    var nz = gp(5013),
      Xz = gp(3158),
      mz = gp(5160),
      Wz = gp(38449),
      cz = gp(38460),
      Gz = gp(1235),
      wz = gp(4981),
      Pz = gp(38451);

    function Hz(pp) {
      let {
        view: op,
        claiming: gp,
        tabs: Zp
      } = pp;
      const {
        t: Tp
      } = (0, lp.D)(), {
        userContext: zp
      } = (0, cp.d)(), {
        config: Op,
        state: Dp,
        tier: ap,
        xpIntoTier: Bp,
        xpForNextTier: Ip,
        placeholder: bp
      } = op, jp = Date.now(), qp = (0, mz.o)(op, jp), Cp = ap >= Op.tierCount, ip = !bp && qp && !Cp && Ip > 0, Up = Ip > 0 && !Cp ? Math.min(100, Bp / Ip * 100) : 100, rp = (0, mz.g)(op, jp);
      return (0, Rp.jsxs)("header", {
        className: dp()("SeasonPassHeader", {
          SeasonPassHeaderWithTabs: null !== Zp
        }),
        children: [(0, Rp.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, Rp.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, Rp.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: Tp("seasonPass:titleSeason", {
                season: (0, hp.F)(Tp, Dp.seasonId)
              })
            }), (0, Rp.jsx)(Bz.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, Rp.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Rp.jsx)("li", {
                  children: Tp("seasonPass:infoEarnXp", {
                    xp: cz.c
                  })
                }), (0, Rp.jsx)("li", {
                  children: Tp("seasonPass:infoTiers", {
                    xp: Op.xpPerTier,
                    tiers: Op.tierCount
                  })
                }), (0, Rp.jsx)("li", {
                  children: Tp("seasonPass:infoTracks")
                }), (0, Rp.jsx)("li", {
                  children: Tp("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, Rp.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, Rp.jsx)(Vp.e, {
              name: "hourglass"
            }), " ", qp ? Tp("seasonPass:endsIn", {
              time: (0, wz.c)((op.endsAtMs - jp) / 6e4)
            }) : (0, hp.d)(op.claimEndsAtMs, Tp, jp)]
          })]
        }), (0, Rp.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, Rp.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, Rp.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: Tp("seasonPass:tier"),
              "aria-label": bp ? void 0 : `${Tp("seasonPass:tier")} ${ap}`,
              children: !bp && ap
            }), (0, Rp.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": bp ? void 0 : Math.round(Up),
              "aria-busy": bp,
              children: [(0, Rp.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${Up}%`
                }
              }), (0, Rp.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!bp && Cp && Tp("seasonPass:passComplete"), ip && Tp("seasonPass:xpProgress", {
                  xp: Bp,
                  xpForNextTier: Ip
                })]
              })]
            }), ip && (0, Rp.jsxs)(Rp.Fragment, {
              children: [(0, Rp.jsx)(Vp.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, Rp.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: ap + 1
              })]
            })]
          }), (0, Rp.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [qp && !Cp && rp && (0, Rp.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, Rp.jsx)(Vp.e, {
                name: "angles-up"
              }), " ", Tp("seasonPass:xpBoostActive", {
                multiplier: rp.multiplier,
                time: (0, wz.c)(Math.ceil((rp.endsAtMs - jp) / 6e4))
              })]
            }), qp && !Cp && !rp && (0, Rp.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: Tp("seasonPass:playToEarn")
            }), zp.type === Gz.d.ANONYMOUS && (0, Rp.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: Tp("seasonPass:logInToKeep")
            })]
          })]
        }), (0, Rp.jsx)(Pz.d, {
          count: op.claimable.length,
          claiming: gp
        }), null !== Zp && (0, Rp.jsx)(OT.d, {
          className: "SeasonPassHeaderTabs",
          ariaLabel: Tp("seasonPass:title"),
          options: [{
            value: "pass",
            label: Tp("seasonPass:passTab")
          }, {
            value: "gifting",
            label: `\ud83c\udf81 ${Tp("seasonPass:giftingTab")}`
          }],
          value: Zp.value,
          onChange: Zp.onChange,
          padTabs: "2"
        })]
      })
    }
    var uz = gp(5030),
      Yz = gp(4888),
      xz = gp(38462),
      Qz = gp(38476),
      Ez = gp(4208),
      hz = gp(38472);

    function tz(pp) {
      let {
        view: op
      } = pp;
      const {
        t: gp,
        selectedLanguage: Tp
      } = (0, lp.D)(), {
        config: zp,
        state: Dp
      } = op, ap = zp.tierCount, Bp = (0, mz.o)(op) ? (0, nz.f)(zp, Dp.xp, ap) : null, [Ip, bp] = (0, Zp.useState)(null), jp = (0, Zp.useRef)(!0);
      if ((0, Zp.useEffect)((() => (jp.current = !0, () => {
          jp.current = !1
        })), []), null === Bp && null === Ip) return null;
      return (0, Rp.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, Rp.jsx)(Bz.d, {
          tooltipInner: (0, Rp.jsx)("div", {
            className: "CircleInfoTooltip",
            children: gp(Dp.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, Rp.jsx)(Op.m, {
            loading: null !== Ip,
            onClick: () => {
              null !== Bp && null === Ip && (async pp => {
                const op = (0, nz.e)(zp, {
                  tier: ap,
                  track: Dp.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, hz.d)(gp, Tp.code, op, ap, pp)) return;
                bp(pp);
                const Zp = await (0, hz.e)(ap, pp);
                jp.current && bp(null), null !== Zp && zT.i.showMessage({
                  translationKey: Zp
                })
              })(Bp)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${ap}:${Bp}`
            },
            children: (0, Rp.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [gp("seasonPass:unlockAll"), (0, Rp.jsx)("span", {
                children: "\xb7"
              }), (0, Rp.jsx)(Ez.b, {
                amount: null !== Bp && void 0 !== Bp ? Bp : Ip
              })]
            })
          })
        })
      })
    }
    var ez = gp(38481),
      fz = gp(1966),
      Kz = gp(6818),
      Nz = gp(38487),
      pO = gp(38492);

    function oO(pp) {
      var op, gp;
      let {
        view: Tp,
        claimingKeys: zp,
        hyperWaitingCount: Op,
        onClaim: Dp,
        hidden: ap = !1
      } = pp;
      const {
        t: Bp
      } = (0, lp.D)(), Ip = (0, Zp.useRef)(null), bp = (0, Zp.useRef)(null);
      (0, fz.e)(bp);
      const {
        config: jp,
        tier: qp,
        xpIntoTier: Cp,
        xpForNextTier: ip,
        state: Up
      } = Tp, rp = (0, cp.d)().userContext.getOwnedCosmeticPacks(), Vp = (0, mz.o)(Tp), vp = (0, Qz.h)(Up.hasHyperRank, Vp), Sp = (0, Zp.useRef)(!1);
      (0, Zp.useLayoutEffect)((() => {
        Tp.placeholder || (Sp.current = !1)
      }), [Tp.placeholder]);
      const Fp = null !== (op = null === (gp = Tp.claimable[0]) || void 0 === gp ? void 0 : gp.tier) && void 0 !== op ? op : Math.min(qp + 1, jp.tierCount),
        {
          drawn: Ap,
          allDrawn: yp,
          show: sp,
          showAll: Jp
        } = (0, Kz.i)(jp.tierCount, gO, ap),
        Lp = (0, Zp.useRef)(null);
      (0, Zp.useLayoutEffect)((() => {
        const pp = Ip.current;
        if (!Sp.current) {
          const op = pp.querySelector(`[data-tier="${Fp}"]`).getBoundingClientRect(),
            gp = pp.getBoundingClientRect();
          pp.scrollLeft += op.left - gp.left - .3 * pp.clientWidth, pp.scrollTop += op.top - gp.top - .3 * pp.clientHeight, Lp.current = {
            left: pp.scrollLeft,
            top: pp.scrollTop
          }
        }
        yp || sp((0, Kz.e)(pp, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [Fp, Tp.placeholder]), (0, Zp.useLayoutEffect)((() => {
        if (yp) return;
        const pp = Ip.current;
        return (0, Kz.h)(pp, (() => {
          sp((0, Kz.e)(pp, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [yp, sp]), (0, Zp.useEffect)((() => {
        const pp = Ip.current;

        function op(op) {
          Sp.current = !0, Math.abs(op.deltaY) <= Math.abs(op.deltaX) || pp.scrollWidth <= pp.clientWidth || (op.preventDefault(), pp.scrollLeft += op.deltaY)
        }
        return pp.addEventListener("wheel", op, {
          passive: !1
        }), () => {
          pp.removeEventListener("wheel", op)
        }
      }), []);
      const kp = ip > 0 ? Cp / ip : 1;
      return (0, Rp.jsxs)("div", {
        className: dp()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !Up.hasHyperRank
        }),
        style: ap ? Nz.b : void 0,
        children: [(0, Rp.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, Rp.jsxs)("div", {
            className: dp()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !Up.hasHyperRank || vp
            }),
            ref: bp,
            children: [(0, Rp.jsx)(Yz.b, {
              track: "hyper",
              name: Bp("seasonPass:hyperTrack"),
              locked: !Up.hasHyperRank
            }), (0, Rp.jsx)(Qz.e, {
              waitingCount: Op,
              hasHyperRank: Up.hasHyperRank,
              accruing: Vp
            })]
          }), (0, Rp.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, Rp.jsx)(Yz.b, {
              track: "free",
              name: Bp("seasonPass:freeTrack")
            })
          })]
        }), (0, Rp.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: Ip,
          onPointerDown: () => {
            Sp.current = !0
          },
          onScroll: pp => {
            const op = Lp.current,
              {
                scrollLeft: gp,
                scrollTop: Zp
              } = pp.currentTarget;
            yp || (null === op || void 0 === op ? void 0 : op.left) === gp && op.top === Zp || Jp()
          },
          children: (0, Rp.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [jp.tiers.map((pp => {
              const op = pp.tier,
                gp = function(pp, op, gp) {
                  if (pp <= op) return "reached";
                  return gp && pp === op + 1 ? "earning" : "locked"
                }(op, qp, Vp),
                Zp = "earning" === gp,
                Op = op === jp.tierCount,
                ap = (0, pO.c)(op, qp, jp.tierCount, Vp, kp);
              return (0, Rp.jsx)(ZO, {
                tierRewards: pp,
                final: Op,
                drawTiles: Op || op >= Ap.from && op <= Ap.to,
                nodeState: gp,
                roadFillLeft: ap.left,
                roadFillRight: ap.right,
                progress: Zp ? kp : 0,
                freeState: Tp.tileState({
                  tier: op,
                  track: "free"
                }),
                hyperState: Tp.tileState({
                  tier: op,
                  track: "hyper"
                }),
                freeClaiming: zp.has((0, mz.u)({
                  tier: op,
                  track: "free"
                })),
                hyperClaiming: zp.has((0, mz.u)({
                  tier: op,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, hp.f)(jp, {
                  tier: op,
                  track: "free"
                }, rp),
                hyperOwnedSuperGems: (0, hp.f)(jp, {
                  tier: op,
                  track: "hyper"
                }, rp),
                hasHyperRank: Up.hasHyperRank,
                onClaim: Dp
              }, op)
            })), !Tp.placeholder && (0, Rp.jsx)(tz, {
              view: Tp
            })]
          })
        })]
      })
    }
    const gO = 2;
    const ZO = (0, Zp.memo)((function(pp) {
      let {
        tierRewards: op,
        final: gp,
        drawTiles: Zp,
        nodeState: Tp,
        roadFillLeft: zp,
        roadFillRight: Op,
        progress: Dp,
        freeState: ap,
        hyperState: Bp,
        freeClaiming: Ip,
        hyperClaiming: lp,
        freeOwnedSuperGems: bp,
        hyperOwnedSuperGems: jp,
        hasHyperRank: qp,
        onClaim: Cp
      } = pp;
      const {
        tier: ip
      } = op;
      return (0, Rp.jsxs)("div", {
        className: dp()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: gp
        }),
        "data-tier": ip,
        children: [(0, Rp.jsx)(OO, {
          tier: ip,
          track: "hyper",
          reward: Zp ? op.hyper : null,
          tileState: Bp,
          claiming: lp,
          ownedSuperGems: jp,
          hyperMark: zO(qp, Bp),
          final: gp,
          onClaim: Cp
        }), (0, Rp.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, Rp.jsx)(TO, {
            side: "left",
            fill: zp
          }), (0, Rp.jsx)(TO, {
            side: "right",
            fill: Op
          }), (0, Rp.jsx)(ez.b, {
            tier: ip,
            state: Tp,
            progress: Dp
          })]
        }), (0, Rp.jsx)(OO, {
          tier: ip,
          track: "free",
          reward: Zp ? op.free : null,
          tileState: ap,
          claiming: Ip,
          ownedSuperGems: bp,
          hyperMark: null,
          final: gp,
          onClaim: Cp
        })]
      })
    }));

    function TO(pp) {
      let {
        side: op,
        fill: gp
      } = pp;
      return (0, Rp.jsx)("span", {
        className: dp()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === op,
          SeasonPassTrackRoadRight: "right" === op,
          SeasonPassTrackRoadFilled: gp >= 1
        }),
        children: gp > 0 && gp < 1 && (0, Rp.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": gp
          }
        })
      })
    }

    function zO(pp, op) {
      return pp ? null : "claimed" === op ? "bolt" : "padlock"
    }

    function OO(pp) {
      let {
        tier: op,
        track: gp,
        reward: Zp,
        tileState: Tp,
        claiming: zp,
        ownedSuperGems: Op,
        hyperMark: Dp,
        final: ap,
        onClaim: Bp
      } = pp;
      const {
        t: Ip
      } = (0, lp.D)();
      return Zp ? (0, Rp.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${gp}`,
        children: (0, Rp.jsx)(uz.g, {
          reward: Zp,
          tileState: Tp,
          track: gp,
          size: "large",
          onClaim: () => {
            Bp({
              tier: op,
              track: gp
            })
          },
          claiming: zp,
          hyperMark: Dp,
          ownedSuperGems: Op,
          onPreview: () => {
            (0, xz.m)(Zp, {
              tier: op,
              track: gp
            })
          },
          children: ap && (0, Rp.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: Ip("seasonPass:finalReward")
          })
        })
      }) : (0, Rp.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${gp}`
      })
    }
    var DO = gp(5173),
      aO = gp(38495),
      BO = gp(38516);

    function IO(pp) {
      let {
        show: op
      } = pp;
      const {
        keys: gp,
        shownKey: Zp
      } = (0, Nz.d)(op);
      return (0, Rp.jsx)(Rp.Fragment, {
        children: gp.map((pp => (0, Rp.jsx)(lO, {
          show: pp === Zp
        }, pp)))
      })
    }

    function lO(pp) {
      let {
        show: op
      } = pp;
      const {
        t: gp
      } = (0, lp.D)(), Tp = (0, Zo.d)();
      (0, Zp.useEffect)((() => op ? xz.g : void 0), [op]);
      const [zp, Op] = (0, Xz.f)((pp => {
        (0, Ep.reportAnalyticsClick)({
          id: "season_pass.open",
          value: pp
        })
      })), {
        userContext: Dp
      } = (0, cp.d)(), ap = "loaded" === Tp.status ? Tp.view : "noSeason" === Tp.status ? null : (0, Wz.e)(Dp.getPlayerRanks().includes("hyper"));
      return (0, Rp.jsxs)("div", {
        className: "SeasonPassScreen",
        style: op ? void 0 : Nz.b,
        children: [null === ap && "loading" === Tp.status && (0, Rp.jsx)(ro.d, {}), null === ap && "error" === Tp.status && (0, Rp.jsx)(bO, {}), "noSeason" === Tp.status && (0, Rp.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, Rp.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, hp.e)(gp)
          })
        }), null !== ap && (0, Rp.jsx)(qO, {
          show: op,
          view: ap,
          claimingKeys: "loaded" === Tp.status ? Tp.claimingKeys : jO,
          loadFailed: "error" === Tp.status,
          tab: zp,
          onTabChange: Op
        })]
      })
    }

    function bO() {
      const {
        t: pp
      } = (0, lp.D)();
      return (0, Rp.jsx)(BO.d, {
        message: pp("seasonPass:errorLoad"),
        onRetry: () => {
          Zo.b.retry()
        }
      })
    }
    const jO = new Set;

    function qO(pp) {
      let {
        show: op,
        view: gp,
        claimingKeys: Tp,
        loadFailed: zp,
        tab: Op,
        onTabChange: Dp
      } = pp;
      const ap = gp.config.gifting,
        Bp = null !== ap && "gifting" === Op,
        Ip = gp.config.tiers.filter((pp => "needsHyper" === gp.tileState({
          tier: pp.tier,
          track: "hyper"
        }))).length,
        lp = Tp.size > 0,
        bp = (0, DO.D)(),
        jp = (0, Zp.useRef)({
          view: gp,
          itemsEnabled: bp
        });
      jp.current = {
        view: gp,
        itemsEnabled: bp
      };
      const qp = (0, Zp.useCallback)((pp => {
          const {
            view: op,
            itemsEnabled: gp
          } = jp.current, Zp = (0, nz.e)(op.config, pp);
          null !== Zp && (0, mz.s)(Zp, op, gp) ? (0, xz.m)(Zp, pp) : function(pp) {
            Zo.b.claim(pp).catch((pp => {
              console.error("Failed to claim season pass reward", pp)
            }))
          }(pp)
        }), []),
        {
          keys: Cp,
          shownKey: ip
        } = (0, Nz.d)(!Bp && !zp);
      return (0, Rp.jsxs)("div", {
        className: dp()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: Bp,
          SeasonPassScreenPlaceholder: gp.placeholder
        }),
        children: [(0, Rp.jsx)(Hz, {
          view: gp,
          claiming: lp,
          tabs: null !== ap ? {
            value: Op,
            onChange: Dp
          } : null
        }), Bp && (0, Rp.jsx)(aO.c, {
          seasonId: gp.state.seasonId,
          config: ap,
          accruing: (0, mz.o)(gp)
        }, gp.state.seasonId), !Bp && zp && (0, Rp.jsx)(bO, {}), Cp.map((pp => {
          const zp = !op || pp !== ip;
          return (0, Rp.jsxs)(Zp.Fragment, {
            children: [(0, Rp.jsx)(oO, {
              view: gp,
              claimingKeys: Tp,
              hyperWaitingCount: Ip,
              onClaim: qp,
              hidden: zp
            }), (0, Rp.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: zp ? Nz.b : void 0,
              children: [(0, Rp.jsx)(Pz.d, {
                count: gp.claimable.length,
                claiming: lp
              }), (0, Rp.jsx)(Qz.e, {
                waitingCount: Ip,
                hasHyperRank: gp.state.hasHyperRank,
                accruing: (0, mz.o)(gp)
              })]
            })]
          }, pp)
        }))]
      })
    }
    const CO = () => Promise.all([gp.e(303), gp.e(334), gp.e(302), gp.e(314), gp.e(337), gp.e(345), gp.e(338)]).then((() => gp(44586))),
      iO = (0, go.c)() ? {
        Label: (0, Zp.lazy)((() => CO().then((pp => ({
          default: pp.LegacyAchievementsTabLabel
        }))))),
        Shown: (0, Zp.lazy)((() => CO().then((pp => ({
          default: pp.LegacyAchievementsTabShown
        }))))),
        Body: (0, Zp.lazy)(CO)
      } : null,
      UO = pp => {
        let {
          action: op,
          padAction: gp
        } = pp;
        const {
          isTouchScreen: Zp
        } = (0, zp.m)(["isTouchScreen"]), Tp = (0, kp.w)();
        return Zp && !Tp ? null : (0, Rp.jsx)(Lp.c, {
          className: "EverythingMenuTabKey",
          noaAction: op,
          padHidesKey: !0,
          padMenuShortcut: gp
        })
      },
      rO = (0, Zp.memo)((function() {
        const {
          t: pp
        } = (0, lp.D)(), {
          gameState: op,
          crosshairGameView: gp,
          everythingMenuOverLoadingScreen: rp
        } = (0, zp.m)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen"]), Vp = (0, zo.t)((0, To.h)()), {
          userContext: vp
        } = (0, cp.d)(), Sp = (0, Zo.g)(), Fp = (0, Xp.usePurchasesAllowed)(), Lp = (0, sp.D)(), {
          view: kp
        } = (0, Kp.t)(), Gp = "dot" === Lp || null === Lp && "ready" === (null === kp || void 0 === kp ? void 0 : kp.kind), wp = (pp, op) => (0, Rp.jsx)(UO, {
          action: pp,
          padAction: op
        }), [Pp, Hp] = (0, Zp.useState)(null), [Yp, go] = (0, Zp.useState)(null), Do = (0, Zp.useRef)(null), ao = (0, Zp.useRef)(null);
        (0, Zp.useEffect)((() => {
          var pp;
          const op = null === (pp = ao.current) || void 0 === pp ? void 0 : pp.querySelector(".EverythingMenuTabActive");
          null === op || void 0 === op || op.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [Vp]);
        const Bo = {
            ..."inGame" === op ? {} : (0, Op.fb)({
              focusOnClick: !1
            }),
            ...Dp.e
          },
          Io = pp => {
            const op = (0, ap.h)((op => {
              (0, Op.bb)(op.currentTarget), To.b.openPage(pp)
            }), "pointerup");
            return {
              ...Bo,
              onPointerDown: pp => {
                Bo.onPointerDown(pp), op.onPointerDown(pp)
              },
              onPointerUp: pp => {
                Bo.onPointerUp(pp), op.onPointerUp(pp)
              },
              onClick: op.onClick
            }
          },
          bo = iO && (0, Rp.jsx)("div", {
            ...Io(Cp.D),
            "data-pad-tab": !0,
            "data-pad-selected": Vp === Cp.D ? "true" : void 0,
            className: dp()("EverythingMenuTab EverythingMenuTabAchievements", {
              EverythingMenuTabActive: Vp === Cp.D
            }),
            children: (0, Rp.jsx)(Zp.Suspense, {
              fallback: null,
              children: (0, Rp.jsx)(iO.Label, {})
            })
          }),
          jo = null !== Vp;
        (0, Zp.useEffect)((() => {
          Vp === Cp.t.CUSTOMISATION ? (0, Ep.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, fp.h)()
          }) : null === Vp && zp.b.get("everythingMenuOverLoadingScreen") && zp.b.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [Vp]);
        const qo = Vp !== Cp.t.COSMETIC_SHOP && !gp,
          Co = Vp === Cp.t.SHOP;
        async function io() {
          await async function() {
            if (!Pp) return;
            await Pp(), Hp(null)
          }(), To.b.close()
        }
        const Uo = (0, Zp.useRef)(null),
          ro = (0, Zp.useCallback)((() => null !== Uo.current && (0, np.h)(Uo.current)), []);

        function Vo() {
          To.b.back()
        }(0, Zp.useEffect)((() => To.b.registerStepBack((() => !!ro() || !!Pp && (io(), !0)))), [ro, Pp]);
        const vo = (0, Zp.useMemo)((() => "inGame" === op ? {
            text: pp("settingsMenu:exitGame"),
            onClick: () => {
              (0, Mp.e)()
            }
          } : (0, bp.isDiscordClient)() ? {
            text: pp("settingsMenu:exitGame"),
            onClick: () => {
              (0, jp.q)()
            }
          } : null), [op, pp]),
          So = jo && !gp,
          Ro = "inGame" !== op,
          Fo = So && Ro,
          Ao = Ro || Vp === Cp.D;
        (0, Zp.useLayoutEffect)((() => {
          if (Fo) return zp.b.set({
            menuCoversPage: !0
          }), () => {
            zp.b.set({
              menuCoversPage: !1
            })
          }
        }), [Fo]);
        const yo = (0, Zp.useRef)(null),
          so = So && !(0, zo.g)(Vp) && "inGame" === op;
        (0, Np.f)(yo, so, ".EverythingMenuBackButton", "leave"), (0, Np.f)(yo, so, ".EverythingMenuBody", "menu");
        const Jo = (0, Rp.jsx)("div", {
          className: dp()("EverythingMenuCloseButtonClickZone", {
            EverythingMenuCloseButtonInSlot: null !== Yp
          }),
          onClick: Vo,
          children: (0, Rp.jsx)(Op.i, {
            className: "EverythingMenuCloseButton"
          })
        });
        return (0, Rp.jsx)(Bp.e, {
          showing: jo,
          globallyUniqueKey: Oo.c,
          alwaysMountChildren: !0,
          keepsMovement: Co,
          doGameplayStartStopOnShow: "inGame" === op,
          children: (0, Rp.jsx)(qp.e, {
            className: dp()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: rp
            }),
            show: So,
            children: (0, Rp.jsx)(Ip.c, {
              close: Vo,
              togglePointerLock: !1,
              closeClassnameList: null !== Yp ? yp.c : void 0,
              closeOnPressBackground: yp.g,
              children: (0, Rp.jsxs)("div", {
                className: "EverythingMenu",
                ref: yo,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": Ao ? "1" : "0.85"
                },
                children: [!(0, zo.g)(Vp) && (0, Rp.jsxs)("div", {
                  className: "EverythingMenuTabList",
                  children: [(0, Rp.jsxs)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerStart",
                    children: [vo && (0, Rp.jsx)(Op.b, {
                      className: "EverythingMenuBackButton",
                      padDestructive: !0,
                      onClick: vo.onClick,
                      children: vo.text
                    }), (0, Rp.jsx)(xp, {}), jo && Fp && (0, Rp.jsx)("div", {
                      ...Bo,
                      className: "EverythingMenuWallet",
                      title: pp("homePage:getPremiumCurrency"),
                      onClick: () => {
                        (0, sp.l)({
                          mode: "self",
                          source: "menuWallet"
                        })
                      },
                      children: (0, Rp.jsx)(Jp.c, {})
                    })]
                  }), (0, Rp.jsxs)("div", {
                    className: "EverythingMenuTabListInner",
                    ref: ao,
                    "data-pad-tabs": "1",
                    children: [(0, Rp.jsxs)("div", {
                      ...Io(Cp.t.SETTINGS),
                      "data-pad-tab": !0,
                      "data-pad-selected": Vp === Cp.t.SETTINGS ? "true" : void 0,
                      className: dp()("EverythingMenuTab EverythingMenuTabSettings", {
                        EverythingMenuTabActive: Vp === Cp.t.SETTINGS
                      }),
                      children: [pp("general:settings"), wp("OpenSettings", "pause")]
                    }), (0, Rp.jsxs)("div", {
                      ...Io(Cp.t.CUSTOMISATION),
                      "data-pad-tab": !0,
                      "data-pad-selected": Vp === Cp.t.CUSTOMISATION ? "true" : void 0,
                      className: dp()("EverythingMenuTab", {
                        EverythingMenuTabActive: Vp === Cp.t.CUSTOMISATION
                      }),
                      children: [pp("general:player"), wp("OpenCharacterCustomization")]
                    }), Wp.featureFlags.useSocialFeatures && (0, Rp.jsxs)("div", {
                      ...Io(Cp.t.SOCIAL),
                      "data-pad-tab": !0,
                      "data-pad-selected": Vp === Cp.t.SOCIAL ? "true" : void 0,
                      className: dp()("EverythingMenuTab", {
                        EverythingMenuTabActive: Vp === Cp.t.SOCIAL
                      }),
                      ...(0, Ep.getAnalyticsClickAttributes)({
                        id: "social.open_menu",
                        value: "menu_tab"
                      }, Vp === Cp.t.SOCIAL),
                      children: [pp("socialBar:social"), (0, Rp.jsx)(Qp.c, {})]
                    }), Sp && (0, Rp.jsx)("div", {
                      ...Io(Cp.t.SEASON_PASS),
                      "data-pad-tab": !0,
                      "data-pad-selected": Vp === Cp.t.SEASON_PASS ? "true" : void 0,
                      className: dp()("EverythingMenuTab", {
                        EverythingMenuTabActive: Vp === Cp.t.SEASON_PASS
                      }),
                      children: (0, hp.F)(pp, Sp.seasonId)
                    }), bo && iO && (0, Rp.jsx)(Zp.Suspense, {
                      fallback: bo,
                      children: (0, Rp.jsx)(iO.Shown, {
                        children: bo
                      })
                    }), (0, Kp.m)(kp) && (0, Rp.jsxs)("div", {
                      ...Io(Cp.t.COSMETIC_SHOP),
                      "data-pad-tab": !0,
                      "data-pad-selected": Vp === Cp.t.COSMETIC_SHOP ? "true" : void 0,
                      className: dp()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
                        EverythingMenuTabActive: Vp === Cp.t.COSMETIC_SHOP
                      }),
                      children: [(0, Rp.jsx)("span", {
                        className: "EverythingMenuTabCosmeticShopText",
                        children: pp("store:title")
                      }), "new" === Lp && (0, Rp.jsx)(tp.b, {}), Gp && (0, Rp.jsx)("span", {
                        className: "EverythingMenuTabStoreDot"
                      })]
                    }), "inGame" === op && (0, Rp.jsxs)("div", {
                      ...Io(Cp.t.LOBBY_LEADERBOARD),
                      "data-pad-tab": !0,
                      "data-pad-selected": Vp === Cp.t.LOBBY_LEADERBOARD ? "true" : void 0,
                      className: dp()("EverythingMenuTab", {
                        EverythingMenuTabActive: Vp === Cp.t.LOBBY_LEADERBOARD
                      }),
                      children: [pp("general:lobby"), wp("OpenLobbyLeaderboard", "leaderboard")]
                    })]
                  }), (0, Rp.jsx)("div", {
                    className: "EverythingMenuTabListButtonContainer EverythingMenuTabListButtonContainerEnd",
                    children: Jo
                  })]
                }), (0, zo.g)(Vp) && null === Yp && Jo, (0, zo.g)(Vp) && null !== Yp && (0, Tp.createPortal)(Jo, Yp), (0, Rp.jsxs)("div", {
                  ref: Uo,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  children: [(0, Rp.jsx)(dT, {
                    show: Vp === Cp.t.SETTINGS,
                    setBeforeResumeCallback: Hp
                  }), (0, Rp.jsx)(RT, {
                    show: Vp === Cp.t.CUSTOMISATION
                  }), (0, Rp.jsx)(ep.d.Provider, {
                    value: go,
                    children: (0, Rp.jsx)(Zp.Suspense, {
                      fallback: null,
                      children: (0, Rp.jsx)(Up.d, {
                        show: Vp === Cp.t.SHOP,
                        LegacySidebar: Ap
                      })
                    })
                  }), (0, Rp.jsx)(JT, {
                    show: Vp === Cp.t.LOBBY_LEADERBOARD
                  }), Fp && (0, Rp.jsx)(zz, {
                    show: Vp === Cp.t.COSMETIC_SHOP
                  }), !Fp && (0, Rp.jsx)(Dz, {
                    show: Vp === Cp.t.COSMETIC_SHOP
                  }), (0, Rp.jsx)(kz, {
                    show: Vp === Cp.t.SOCIAL
                  }), (0, Rp.jsx)(IO, {
                    show: Vp === Cp.t.SEASON_PASS
                  }), iO && Vp === Cp.D && (0, Rp.jsx)(Zp.Suspense, {
                    fallback: null,
                    children: (0, Rp.jsx)(iO.Body, {})
                  })]
                }), (0, Rp.jsx)(Zp.Suspense, {
                  fallback: null,
                  children: (0, Rp.jsx)(oo.g, {})
                }), !(0, Wp.isMobileApp)() && (0, po.k)() && (0, ip.h)(vp.getPlayerRanks()) && (0, Rp.jsx)(qp.e, {
                  ref: Do,
                  className: dp()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: Co
                  }),
                  show: qo,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: (0, Rp.jsx)(mp.b, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: Do
                    },
                    showing: jo && qo,
                    verticalAlign: "center",
                    horizontalAlign: Co ? "end" : "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  12344: (pp, op, gp) => {
    gp.d(op, {
      b: () => Sp,
      d: () => Vp,
      h: () => vp
    });
    var Zp = gp(2611),
      Tp = gp(2670),
      zp = gp(4286),
      Op = gp(4232),
      Dp = gp(4291),
      ap = gp(4338),
      Bp = gp(4227),
      Ip = gp(4253),
      lp = gp(4239),
      bp = gp(4289);
    const jp = {
        ...Bp.t,
        hudId: "tasks"
      },
      qp = {
        ...Bp.f,
        hudId: "cosmetics"
      },
      Cp = {
        ...Bp.n,
        hudId: "scoreboard"
      },
      ip = {
        ...Bp.h,
        hudId: "emotes"
      },
      Up = {
        ...Bp.k,
        hudId: "invite"
      },
      rp = {
        ...Bp.C,
        hudId: "invite"
      },
      dp = {
        id: "CodeEditor",
        icon: "code",
        noaAction: null,
        open: () => {
          (0, Op.m)(Zp.gameBridge.lookup("localPos", null), "touch_button")
        }
      };

    function Vp() {
      return function(pp, op) {
        const gp = [...pp, ...op];
        return (0, ap.N)(Dp.E).flatMap((pp => gp.filter((op => op.hudId === pp))))
      }(function() {
        const pp = !!(0, lp.h)("canCustomiseChar"),
          op = [];
        return (0, Bp.y)() && op.push(jp), pp && op.push(qp), op.push(Cp, ip), op
      }(), function() {
        const pp = (0, Tp.h)("connectedGame", bp.b);
        return (0, zp.b)() ? [Up] : pp ? [rp] : []
      }())
    }

    function vp() {
      const pp = Vp();
      return Dp.E.filter((op => !ap.s.has(op) || pp.some((pp => pp.hudId === op))))
    }

    function Sp() {
      return {
        rightOfCamera: (0, Ip.e)() ? Bp.q : null,
        leftEnd: null === (0, Bp.x)() ? null : dp
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);