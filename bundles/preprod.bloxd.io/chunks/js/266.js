export const id = 266;
export const ids = [266];
export const modules = {
  41874: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => AO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(5498),
      uO = MO(18),
      kO = MO(3119),
      aO = MO(5316),
      QO = MO(2650),
      LO = MO(13),
      gO = MO(2558),
      zO = MO(41879),
      EO = MO(3994),
      PO = MO(5443),
      xO = MO(4872),
      XO = MO(4860),
      pO = MO(4853),
      wO = MO(6593),
      CO = MO(41887),
      ZO = MO(3096),
      KO = MO(2654),
      UO = (MO(41912), MO(1386));

    function sO(OO) {
      for (let MO = OO.length - 1; MO >= 0; MO--) {
        const TO = "string" === typeof(DO = OO[MO]) ? DO : "str" in DO && "string" === typeof DO.str ? DO.str : "";
        if ("" !== TO.trim()) return TO
      }
      var DO;
      return ""
    }

    function AO(OO) {
      let {
        messages: DO,
        reportedPlayers: MO
      } = OO;
      return (0, UO.jsx)(UO.Fragment, {
        children: DO.map((OO => (0, UO.jsx)(RO, {
          message: OO,
          reportedPlayers: MO
        }, OO.clientChatMsgId)))
      })
    }
    const RO = (0, TO.memo)((function(OO) {
      var DO;
      let {
        message: MO,
        reportedPlayers: SO
      } = OO;
      const AO = (0, TO.useRef)(null),
        [RO] = (0, TO.useState)(ZO.k),
        {
          author: jO
        } = MO,
        eO = null === jO || void 0 === jO ? void 0 : jO.id,
        yO = null !== (DO = null === jO || void 0 === jO ? void 0 : jO.name) && void 0 !== DO ? DO : void 0,
        iO = (0, QO.e)(yO),
        YO = null !== jO && void 0 !== jO && jO.profileEffect ? EO.f[jO.profileEffect] : void 0,
        WO = null !== jO && !jO.local,
        {
          worldCodeLineId: fO
        } = MO,
        NO = (0, KO.e)("hiddenPlayerNames", (OO => (0, PO.m)(WO, yO, OO))),
        lO = null === MO.serverChatMsgId || null === jO ? null : {
          text: sO(MO.content),
          hiddenFromReplay: MO.hiddenFromReplay,
          serverChatMsgId: MO.serverChatMsgId,
          authorId: jO.id
        },
        dO = (0, aO.g)(WO && null !== yO && void 0 !== yO ? yO : null),
        qO = (0, pO.j)(AO);
      (0, TO.useEffect)((() => () => {
        pO.c.closeIfOwner(AO)
      }), []);
      const hO = null !== jO && null !== fO,
        rO = [];
      WO && null !== lO && !SO.includes(eO) && rO.push({
        icon: "flag",
        text: hO ? "general:reportPlayer" : "general:report",
        onClick: () => {
          uO.k.kL("OpenReportMenu", {
            playerEId: eO,
            playerName: yO,
            xu: lO,
            serverChatMsgId: lO.serverChatMsgId
          })
        }
      }), null !== fO && rO.push({
        icon: "flag",
        text: hO ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          uO.k.kL("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            xu: {
              text: (0, IO.c)(MO.content),
              hiddenFromReplay: MO.hiddenFromReplay
            },
            serverChatMsgId: fO
          })
        }
      });
      const cO = WO && void 0 !== yO ? (0, wO.d)(dO, yO, lO) : [];
      return (0, UO.jsxs)("div", {
        ref: AO,
        className: HO()("MessageWrapper", {
          ChatMsgSelectWrapper: eO,
          Still: RO
        }),
        "data-replay-hidden": MO.hiddenFromReplay ? "" : void 0,
        onContextMenu: NO ? OO => {
          (0, xO.h)(AO, OO, {
            ...(0, PO.j)(eO, yO),
            showLocation: !1,
            status: null,
            extraActions: rO,
            moderationActions: (0, CO.b)(yO),
            friendRequestSource: "chat"
          }, LO.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: NO ? OO => {
          (0, XO.e)(OO, (() => (0, PO.j)(eO, yO).playerSocialPreview))
        } : void 0,
        children: [YO && (0, UO.jsx)(YO, {
          className: "ChatMessageBackground",
          simple: !0
        }), (WO || null !== fO) && !qO && (0, UO.jsx)(zO.e, {
          className: "ChatFloatingActions",
          triggerElementRef: AO,
          options: [...rO.map((OO => {
            let {
              icon: DO,
              text: MO,
              onClick: TO
            } = OO;
            return {
              icon: DO,
              text: MO,
              onPointerDown: TO
            }
          })), ...cO, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: OO => {
              (0, kO.m)(yO, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: NO && "blocked" !== dO
          }]
        }), (0, UO.jsx)(gO.d, {
          text: MO.content,
          friendBadgeFor: iO ? yO : void 0
        }, MO.clientChatMsgId)]
      }, MO.clientChatMsgId)
    }))
  },
  42218: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      CodeEditor: () => IS
    });
    var TO = MO(63),
      SO = MO(18),
      HO = MO(1926),
      IO = MO(383),
      uO = MO(2601),
      kO = MO(42227),
      aO = MO(42244),
      QO = MO(2654),
      LO = MO(3411),
      gO = MO(1415),
      zO = MO(1564),
      EO = MO(6974),
      PO = MO(4238),
      xO = MO(1940),
      XO = MO(96),
      pO = MO(2573),
      wO = MO(1951),
      CO = MO(1348),
      ZO = MO.n(CO),
      KO = MO(1489),
      UO = MO(372),
      sO = MO(706),
      AO = MO(4232),
      RO = MO(42254),
      jO = MO(685),
      eO = MO(41313),
      yO = MO(390),
      iO = MO(1844),
      YO = MO(1809),
      WO = MO(1804),
      fO = MO(4189),
      NO = MO(1386);

    function lO(OO) {
      let {
        peers: DO
      } = OO;
      const [MO, SO] = (0, TO.useState)(null), HO = (0, QO.i)("players"), IO = (0, TO.useRef)(DO);
      DO.length > 0 && (IO.current = DO);
      const uO = IO.current;
      return 0 === uO.length ? null : (0, NO.jsx)("div", {
        className: "CodeEditorPresence",
        children: uO.map((OO => {
          var DO, TO;
          const IO = null !== (DO = null === (TO = HO.byId[OO.playerId]) || void 0 === TO ? void 0 : TO.cosmetics) && void 0 !== DO ? DO : {};
          return (0, NO.jsxs)("div", {
            className: ZO()("PresenceIcon", {
              Viewer: !OO.isEditor
            }),
            style: {
              backgroundColor: OO.colour
            },
            onMouseEnter: () => {
              SO(OO.playerId)
            },
            onMouseLeave: () => {
              SO(null)
            },
            children: [(0, NO.jsx)(fO.e, {
              cosmetics: IO
            }), MO === OO.playerId && (0, NO.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: OO.colour
              },
              children: OO.playerName
            })]
          }, OO.playerId)
        }))
      })
    }
    var dO = MO(1086),
      qO = MO(42248),
      hO = MO(41879),
      rO = MO(42257);

    function cO(OO) {
      const DO = OO.split("/"),
        MO = [];
      for (let TO = 1; TO < DO.length; TO++) MO.push(DO.slice(0, TO).join("/"));
      return MO
    }

    function JO(OO) {
      return OO.slice(OO.lastIndexOf("/") + 1)
    }
    var BO = MO(42251);
    const mO = (0, TO.memo)((function(OO) {
      var DO;
      let {
        files: MO,
        activePath: SO,
        canEdit: HO,
        directoryLinked: IO,
        pluginNames: uO,
        activePluginName: kO,
        activePluginFile: aO,
        onSelect: QO,
        onSelectPlugin: LO,
        onCreate: gO,
        onRename: zO,
        onRenameFolder: EO,
        onDelete: PO,
        onToggleDirectorySync: XO,
        schematics: pO,
        onManageSchematic: wO
      } = OO;
      const {
        t: CO
      } = (0, KO.E)(), ZO = null !== (DO = (0, RO.d)(MO)) && void 0 !== DO ? DO : sO.d, UO = Object.keys(MO), [jO, yO] = (0, TO.useState)((() => new Set)), YO = function(OO, DO, MO) {
        const TO = {
          folders: new Map,
          files: []
        };
        for (const IO of OO) {
          if (IO === DO) continue;
          let OO = TO;
          for (const DO of cO(IO)) {
            let MO = OO.folders.get(DO);
            MO || (MO = {
              folders: new Map,
              files: []
            }, OO.folders.set(DO, MO)), OO = MO
          }
          OO.files.push(IO)
        }
        const SO = [];
        OO.includes(DO) && SO.push({
          kind: "file",
          path: DO,
          name: JO(DO),
          depth: 0
        });
        const HO = (OO, DO) => {
          const TO = [...OO.folders.entries()].sort(((OO, DO) => {
            let [MO] = OO, [TO] = DO;
            return MO.localeCompare(TO)
          }));
          for (const [IO, uO] of TO) {
            const OO = MO.has(IO);
            SO.push({
              kind: "folder",
              path: IO,
              name: JO(IO),
              depth: DO,
              collapsed: OO
            }), OO || HO(uO, DO + 1)
          }
          OO.files.sort(((OO, DO) => OO.localeCompare(DO)));
          for (const MO of OO.files) SO.push({
            kind: "file",
            path: MO,
            name: JO(MO),
            depth: DO
          })
        };
        return HO(TO, 0), SO
      }(UO, ZO, jO);
      (0, TO.useEffect)((() => {
        yO((OO => {
          const DO = new Set(OO);
          let MO = !1;
          for (const TO of cO(SO)) MO = DO.delete(TO) || MO;
          return MO ? DO : OO
        }))
      }), [SO]);
      const fO = UO.length >= eO.K,
        lO = (OO, DO) => {
          if (OO.length > AO.y) return `Path must be at most ${AO.y} characters`;
          if (!(0, AO.v)(OO)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === OO) return "index.d.ts cannot be the world-code entry";
          const TO = !!DO && (0, RO.f)(DO, OO);
          if (DO && (0, RO.i)(DO) && !TO) return `Cannot rename ${DO} (only swapping ${sO.d} and ${sO.h} is allowed)`;
          if (OO in MO) return "A file with that path already exists";
          if ((0, RO.i)(OO) && !TO) {
            if ((OO === sO.d ? sO.h : sO.d) in MO) return `World code cannot have both ${sO.d} and ${sO.h}`
          }
          return null
        },
        dO = OO => {
          WO.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === OO ? void 0 : `${OO}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${BO.c}`,
            validate: OO => lO(OO)
          }).getResult().then((OO => {
            "notificationTornDown" !== OO && null !== OO && "submit" === OO.type && gO(OO.value)
          }))
        },
        hO = OO => {
          WO.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: OO,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${BO.c}`,
            validate: DO => DO === OO ? "That is already the file's path" : lO(DO, OO)
          }).getResult().then((DO => {
            "notificationTornDown" !== DO && null !== DO && "submit" === DO.type && zO(OO, DO.value)
          }))
        },
        mO = OO => {
          const DO = OO => OO.replace(/\/+$/, "");
          WO.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: OO,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${BO.c}`,
            validate: MO => {
              const TO = DO(MO);
              if (TO === OO) return "That is already the folder's path";
              for (const [DO, SO] of(0, RO.m)(UO, OO, TO)) {
                const OO = lO(SO, DO);
                if (null !== OO) return OO
              }
              return null
            }
          }).getResult().then((MO => {
            "notificationTornDown" !== MO && null !== MO && "submit" === MO.type && EO(OO, DO(MO.value))
          }))
        },
        FO = OO => {
          WO.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: OO
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: BO.c
          }).getResult().then((DO => {
            !0 === DO && PO(OO)
          }))
        };
      return (0, NO.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, NO.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, NO.jsx)("span", {
            children: "Files"
          }), HO && !fO && (0, NO.jsx)(xO.r, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              dO()
            },
            children: (0, NO.jsx)(iO.b, {
              name: "plus"
            })
          })]
        }), (0, NO.jsxs)("div", {
          className: "FileTreeList",
          children: [YO.map((OO => {
            const DO = OO.path;
            if ("folder" === OO.kind) return (0, NO.jsx)(oO, {
              path: DO,
              name: OO.name,
              depth: OO.depth,
              collapsed: OO.collapsed,
              onToggle: () => {
                var OO;
                OO = DO, yO((DO => {
                  const MO = new Set(DO);
                  return MO.delete(OO) || MO.add(OO), MO
                }))
              },
              canCreate: HO && !fO,
              canRename: HO,
              onCreate: dO,
              onRename: mO
            }, `folder:${DO}`);
            const TO = (0, RO.i)(DO),
              IO = sO.d in MO && sO.h in MO,
              uO = !TO || IO,
              aO = null === kO && DO === SO;
            return (0, NO.jsx)(VO, {
              path: DO,
              label: OO.name,
              depth: OO.depth,
              isActive: aO,
              canRename: HO,
              onSelect: QO,
              onRename: hO,
              onDelete: FO,
              canDelete: uO && HO
            }, DO)
          })), (0, NO.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, NO.jsxs)("span", {
              children: ["Schematics (", Object.keys(pO).length, "/", rO.e, ")"]
            }), HO && (0, NO.jsx)(xO.r, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(pO).length >= rO.e,
              onClick: () => {
                wO("")
              },
              children: (0, NO.jsx)(iO.b, {
                name: "plus"
              })
            })]
          }), Object.keys(pO).sort().map((OO => (0, NO.jsx)(VO, {
            path: OO,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: wO
          }, OO))), uO.length > 0 && (0, NO.jsxs)(NO.Fragment, {
            children: [(0, NO.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, NO.jsx)("span", {
                children: "Plugins"
              })
            }), uO.map((OO => {
              var DO;
              const MO = qO.e[OO],
                TO = Object.keys(null !== (DO = null === MO || void 0 === MO ? void 0 : MO.files) && void 0 !== DO ? DO : {
                  "index.ts": ""
                }).sort(((OO, DO) => "index.ts" === OO ? -1 : "index.ts" === DO ? 1 : OO.localeCompare(DO)));
              return (0, NO.jsxs)("div", {
                children: [(0, NO.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, RO.w)(OO)
                }), TO.map((DO => (0, NO.jsx)(VO, {
                  path: DO,
                  nested: !0,
                  isActive: kO === OO && aO === DO,
                  canRename: !1,
                  onSelect: () => {
                    LO(OO, DO)
                  },
                  canDelete: !1
                }, DO)))]
              }, OO)
            }))]
          })]
        }), (0, NO.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, NO.jsx)(xO.f, {
            className: "FileTreeFooterButton",
            onClick: XO,
            children: CO(IO ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function FO(OO) {
      return OO > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": OO
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function tO(OO) {
      let {
        depth: DO
      } = OO;
      return (0, NO.jsx)(NO.Fragment, {
        children: Array.from({
          length: DO
        }, ((OO, DO) => (0, NO.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": DO
          }
        }, DO)))
      })
    }

    function oO(OO) {
      let {
        path: DO,
        name: MO,
        depth: TO,
        collapsed: SO,
        onToggle: HO,
        canCreate: IO,
        canRename: uO,
        onCreate: kO,
        onRename: aO
      } = OO;
      const QO = [];
      IO && QO.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          kO(DO)
        }
      }), uO && QO.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          aO(DO)
        }
      });
      const LO = FO(TO);
      return (0, NO.jsxs)("div", {
        className: ZO()("FileTreeItem FileTreeFolder", LO.className),
        style: LO.style,
        children: [(0, NO.jsx)(tO, {
          depth: TO
        }), (0, NO.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !SO,
          onClick: HO,
          children: [(0, NO.jsx)(iO.b, {
            className: "FileTreeFolderCaret",
            name: SO ? "caret-right" : "caret-down"
          }), (0, NO.jsx)(iO.b, {
            className: "FileTreeFolderIcon",
            name: SO ? "folder" : "folder-open"
          }), MO]
        }), (0, NO.jsx)(vO, {
          path: DO,
          actions: QO
        })]
      })
    }

    function vO(OO) {
      let {
        path: DO,
        actions: MO
      } = OO;
      const SO = (0, TO.useRef)(null);
      return 0 === MO.length ? null : (0, NO.jsxs)("div", {
        ref: SO,
        className: "FileTreeItemActions",
        children: [(0, NO.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${DO}`,
          children: (0, NO.jsx)(iO.b, {
            name: "ellipsis"
          })
        }), (0, NO.jsx)(hO.e, {
          triggerElementRef: SO,
          options: MO
        })]
      })
    }

    function VO(OO) {
      let {
        path: DO,
        label: MO = DO,
        depth: TO = 0,
        isActive: SO,
        canRename: HO,
        onSelect: IO,
        onRename: uO,
        onDelete: kO,
        canDelete: aO,
        nested: QO
      } = OO;
      const LO = [];
      HO && uO && LO.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          uO(DO)
        }
      }), aO && kO && LO.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          kO(DO)
        }
      });
      const gO = FO(TO);
      return (0, NO.jsxs)("div", {
        className: ZO()("FileTreeItem", gO.className, {
          Active: SO,
          Nested: QO
        }),
        style: gO.style,
        children: [(0, NO.jsx)(tO, {
          depth: TO
        }), (0, NO.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: MO === DO ? void 0 : DO,
          onClick: () => {
            IO(DO)
          },
          children: MO
        }), (0, NO.jsx)(vO, {
          path: DO,
          actions: LO
        })]
      })
    }
    async function bO(OO) {
      const DO = (0, RO.d)(OO);
      if (!DO || "" === OO[DO].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: TO
      } = await Promise.all([MO.e(371), MO.e(372)]).then((() => MO(55880)));
      return (0, qO.d)(TO(OO))
    }
    var GO = MO(42260),
      nO = MO(675),
      OD = MO(1602);

    function DD(OO, DO) {
      const MO = Object.keys(OO),
        TO = Object.keys(DO);
      if (MO.length !== TO.length) return !1;
      for (const SO of MO)
        if (!(SO in DO) || OO[SO] !== DO[SO]) return !1;
      return !0
    }

    function MD(OO, DO) {
      const MO = [],
        TO = [],
        SO = [];
      for (const HO of Object.keys(DO)) HO in OO ? OO[HO] !== DO[HO] && SO.push(HO) : MO.push(HO);
      for (const HO of Object.keys(OO)) HO in DO || TO.push(HO);
      return MO.sort(), TO.sort(), SO.sort(), {
        creates: MO,
        deletes: TO,
        updates: SO
      }
    }

    function TD(OO, DO) {
      var MO;
      const TO = {
          ...OO
        },
        SO = (0, RO.d)(DO),
        HO = (0, RO.d)(TO);
      if (sO.d in TO && sO.h in TO) {
        const OO = null !== SO && void 0 !== SO ? SO : sO.h,
          MO = OO === sO.d ? sO.h : sO.d;
        var IO;
        if (!(OO in TO)) TO[OO] = null !== (IO = DO[OO]) && void 0 !== IO ? IO : "";
        return delete TO[MO], TO
      }
      var uO;
      return SO && !(SO in TO) ? (HO || (TO[SO] = null !== (uO = DO[SO]) && void 0 !== uO ? uO : ""), TO) : (HO || SO || (TO[sO.d] = null !== (MO = TO[sO.d]) && void 0 !== MO ? MO : "", delete TO[sO.h]), TO)
    }

    function SD(OO, DO) {
      const MO = (0, RO.d)(DO),
        TO = sO.d in DO && sO.h in DO;
      return OO.filter((OO => !(0, RO.i)(OO) || (!!TO || MO !== OO)))
    }
    async function HD(OO, DO, TO) {
      const SO = OO.getLobbyFiles(),
        HO = (0, eO.o)(TO, (0, RO.o)(SO, DO)),
        IO = await OO.ensureJoined(DO),
        kO = (0, AO.z)(IO.docKey);
      if (IO.doc === HO) return;
      for (let MO = 0; MO < 100; MO++) {
        const MO = OO.getCollabSnapshot();
        if (MO && (0, AO.z)(MO.docKey) === kO && OO.getActivePath() === DO) {
          if (OO.replaceActiveDoc(kO, HO)) return;
          await (0, nO.G)(40)
        } else await (0, nO.G)(40)
      }
      const {
        ChangeSet: aO
      } = await MO.e(368).then((() => MO(55481))), QO = OO.getCollabSnapshot(), zO = QO && (0, AO.z)(QO.docKey) === kO ? QO : IO;
      await async function(OO, DO, MO, TO) {
        const SO = OO.of({
            from: 0,
            to: MO.length,
            insert: TO
          }, MO.length),
          HO = JSON.stringify([{
            clientID: DO.clientID,
            changes: SO.toJSON()
          }]),
          IO = (0, AO.z)(DO.docKey);
        HO.length <= AO.i ? uO.gameBridge.send("sendCodeCollab", {
          sT: AO.d.Push,
          AT: IO,
          RT: DO.version,
          yT: HO
        }) : await (0, gO.postJsonWithMetricsCookiesAndJsonResponse)(`${DO.httpConfig.gsUrl}/code/collab-push`, LO.k["collab-push"].toBuffer({
          gameNameWithVariation: DO.httpConfig.gameNameWithVariation,
          lobbyName: DO.httpConfig.lobbyName,
          docKey: IO,
          version: DO.version,
          updates: HO
        }), {
          retries: 0
        })
      }(aO, zO, zO.doc, HO)
    }
    class ID {
      constructor(OO) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = OO
      }
      async writeLobbyFiles(OO) {
        const DO = {
            ...this.bridge.getLobbyFiles()
          },
          MO = {
            ...DO
          };
        for (const {
            path: HO,
            text: IO
          }
          of OO) MO[HO] = IO;
        if (!OO.every((OO => {
            let {
              path: DO,
              text: TO
            } = OO;
            return (0, eO.o)(TO, (0, RO.o)(MO, DO)) === TO
          }))) return !1;
        const TO = [];
        try {
          for (const {
              path: DO,
              text: MO
            }
            of OO) TO.push(DO), DO in this.bridge.getLobbyFiles() || (this.bridge.createFile(DO, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(DO, !0)), await HD(this.bridge, DO, MO)
        } catch (SO) {
          for (const OO of TO) OO in DO ? await HD(this.bridge, OO, DO[OO]).catch((DO => {
            console.error("World Code AI: couldn't put back", OO, DO)
          })) : this.bridge.deleteFile(OO);
          throw SO
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const OO = await (0, GO.w)(this.bridge.getStorageKey());
        return !!OO && (this.handle = OO, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(OO), !0)
      }
      async unlinkFolder() {
        const OO = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, GO.c)(OO), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const OO = this.bridge.getStorageKey(),
          DO = await (0, GO.v)(OO);
        return !!DO && (!!await (0, GO.k)(DO, "readwrite") && (this.handle = DO, this.linked = !0, await (0, GO.J)(OO, DO), await this.scaffoldLocalTypes(DO), !0))
      }
      scaffoldLocalTypes(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const TO = (await bO(DO)).map((OO => qO.e[OO])),
              SO = TO.map((OO => {
                var DO;
                return `${OO.name}:${Object.keys(null!==(DO=null===OO||void 0===OO?void 0:OO.files)&&void 0!==DO?DO:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === SO) return;
            const {
              ensureLocalBloxdTypes: HO
            } = await Promise.all([MO.e(123), MO.e(369), MO.e(375)]).then((() => MO(55886)));
            await HO(OO, TO), this.scaffoldedPluginNamesKey = SO
          } catch (TO) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", TO)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(OO) {
        this.handle && await this.scaffoldLocalTypes(this.handle, OO), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(OO)
      }
      async onDocTextChanged(OO, DO) {
        if (!this.handle) return;
        const MO = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [OO]: DO
        })];
        this.running && (this.pendingDocText.set(OO, DO), MO.push(this.flushDocTextToDisk())), await Promise.all(MO)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const OO = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const DO = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [MO, TO] of DO) this.lastSynced[MO] !== TO && (await (0, GO.S)(OO, MO, TO), this.lastSynced = {
              ...this.lastSynced,
              [MO]: TO
            })
          }
        } catch (DO) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", DO), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
        } finally {
          this.flushingDocText = !1, this.applying = !1, this.settleAfterApplying()
        }
      }
      settleAfterApplying() {
        this.flushDocTextToDisk(), this.recheckDiskFiles()
      }
      async recheckDiskFiles() {
        if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
          this.recheckingDisk = !0;
          try {
            await this.onDiskFilesChanged(await (0, GO.z)(this.handle))
          } catch (OO) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", OO)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, GO.k)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const DO = this.bridge.getLobbyFiles(),
              MO = await (0, GO.z)(this.handle);
            for (const OO of Object.keys(DO).filter(rO.b)) {
              if (MO[OO] === GO.r) return void this.bridge.setMessage(`Move ${OO} outside the linked folder before syncing its placeholder.`, "warning");
              MO[OO] = rO.o
            }
            if (DD(MO, DO)) {
              for (const OO of Object.keys(DO).filter(rO.b)) await (0, GO.S)(this.handle, OO, rO.o);
              return this.lastSynced = {
                ...MO
              }, void this.beginWatch()
            }
            const TO = await this.promptReconcile(function(OO) {
              return null !== (0, RO.d)(OO)
            }(MO));
            if ("unlink" === TO) return void await this.unlinkFolder();
            if ("dismissed" === TO) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === TO) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(MO);
                for (const OO of Object.keys(DO).filter(rO.b)) await (0, GO.S)(this.handle, OO, rO.o);
                this.lastSynced = {
                  ...await (0, GO.z)(this.handle)
                }
              } else await (0, GO.U)(this.handle, DO), this.lastSynced = {
                ...DO
              }
            } catch (OO) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", OO), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(OO) {
        return await new Promise((DO => {
          const MO = [{
              choice: "local",
              Button: xO.f,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: xO.f,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: xO.f,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            TO = (0, NO.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, NO.jsx)(OD.b, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, NO.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: OO ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, NO.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: MO.filter((DO => "local" !== DO.choice || OO)).map((OO => {
                  let {
                    choice: MO,
                    Button: TO,
                    labelKey: HO,
                    descriptionKey: IO
                  } = OO;
                  return (0, NO.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, NO.jsx)(TO, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (OO => {
                          SO.tearDownNotification(), DO(OO)
                        })(MO)
                      },
                      children: this.bridge.t(`codeEditor:${HO}`)
                    }), (0, NO.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${IO}`)
                    })]
                  }, MO)
                }))
              })]
            }),
            SO = WO.NotificationProvider.showCustomPopup({
              body: TO,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: BO.c
            });
          SO.getResult().then((OO => {
            "notificationTornDown" === OO && DO("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, GO.M)(this.handle, (OO => {
          this.onDiskFilesChanged(OO)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (OO) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", OO)
        }
      }
      async onDiskFilesChanged(OO) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const DO = this.bridge.getLobbyFiles();
        let MO = TD(OO, this.lastSynced);
        for (const HO in DO)
          if ((0, rO.b)(HO) && MO[HO] === GO.r) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const TO = Object.keys(MO).filter((OO => (0, rO.b)(OO) && !(OO in DO)));
        TO.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const HO of Object.keys(DO).filter(rO.b))(HO in MO || TO.length > 0 || !(HO in this.lastSynced)) && (MO[HO] = rO.o);
        if (!DD(MO, OO)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(OO, MO), MO = TD(await (0, GO.z)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!DD(MO, this.lastSynced)) {
          this.applying = !0;
          try {
            const OO = MD(this.lastSynced, MO);
            if (await this.pushDiskDeltaToLobby(MO, DO), null !== this.lastLobbySeen)
              for (const MO of [...OO.creates, ...OO.updates, ...OO.deletes])(0, rO.b)(MO) || (MO in DO ? this.lastLobbySeen[MO] = DO[MO] : delete this.lastLobbySeen[MO]);
            this.lastSynced = {
              ...MO
            }
          } catch (SO) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", SO), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(OO, DO) {
        if (this.handle) {
          for (const MO of Object.keys(OO)) MO in DO || await (0, GO.C)(this.handle, MO);
          for (const [MO, TO] of Object.entries(DO)) OO[MO] !== TO && await (0, GO.S)(this.handle, MO, TO)
        }
      }
      async applyRemoteTreeToDisk(OO) {
        if (!this.handle) return;
        const DO = this.lastLobbySeen;
        if (null === DO) return void(this.lastLobbySeen = {
          ...OO
        });
        const MO = Object.keys(OO).filter((MO => DO[MO] !== OO[MO])),
          TO = Object.keys(DO).filter((DO => !(DO in OO)));
        if (0 !== MO.length || 0 !== TO.length) {
          this.applying = !0;
          try {
            for (const DO of [...TO, ...MO]) try {
              if (DO in OO) await (0, GO.S)(this.handle, DO, OO[DO]), this.lastSynced = {
                ...this.lastSynced,
                [DO]: OO[DO]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [DO]: OO[DO]
              };
              else {
                await (0, GO.C)(this.handle, DO);
                const OO = {
                  ...this.lastSynced
                };
                delete OO[DO], this.lastSynced = OO;
                const MO = {
                  ...this.lastLobbySeen
                };
                delete MO[DO], this.lastLobbySeen = MO
              }
            } catch (SO) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", SO), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(OO, DO) {
        const MO = function(OO, DO) {
          const MO = (0, RO.d)(OO),
            TO = (0, RO.d)(DO);
          return MO && TO && MO !== TO ? {
            from: MO,
            to: TO
          } : null
        }(OO, DO);
        return !!MO && (this.bridge.renameFile(MO.from, MO.to), await this.bridge.waitForLobbyPath(MO.to, !0), !0)
      }
      async applyLocalTreeToLobby(OO) {
        var DO;
        const MO = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), OO);
        const TO = this.bridge.getLobbyFiles(),
          SO = MD(TO, OO),
          HO = SD(SO.deletes, TO);
        for (const aO of SO.creates)(0, rO.b)(aO) || (this.bridge.createFile(aO, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(aO, !0));
        for (const aO of HO)(0, rO.b)(aO) || (this.bridge.deleteFile(aO), await this.bridge.waitForLobbyPath(aO, !1));
        if (!(0, RO.d)(this.bridge.getLobbyFiles()) && !(0, RO.d)(OO)) {
          if (this.bridge.createFile(sO.d, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(sO.d, !0), !this.handle) return;
          await (0, GO.S)(this.handle, sO.d, ""), OO = {
            ...OO,
            [sO.d]: ""
          }
        }
        const IO = this.bridge.getLobbyFiles();
        for (const aO of Object.keys(OO))(0, rO.b)(aO) || IO[aO] !== OO[aO] && await HD(this.bridge, aO, OO[aO]);
        const uO = this.bridge.getLobbyFiles(),
          kO = MO in uO ? MO : null !== (DO = (0, RO.d)(uO)) && void 0 !== DO ? DO : sO.d;
        await this.bridge.ensureJoined(kO)
      }
      async pushDiskDeltaToLobby(OO, DO) {
        const MO = this.bridge.getActivePath(),
          TO = await this.renameLobbyEntryIfSwitched(DO, OO) ? this.bridge.getLobbyFiles() : DO,
          SO = MD(this.lastSynced, OO),
          HO = SD(SO.deletes, TO).filter((OO => OO in TO));
        for (const IO of SO.creates)(0, rO.b)(IO) || (IO in this.bridge.getLobbyFiles() || (this.bridge.createFile(IO, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(IO, !0)), await HD(this.bridge, IO, OO[IO]));
        for (const IO of HO)(0, rO.b)(IO) ? await this.bridge.deleteSchematic(IO) : (this.bridge.deleteFile(IO), await this.bridge.waitForLobbyPath(IO, !1));
        for (const IO of SO.updates)(0, rO.b)(IO) || await HD(this.bridge, IO, OO[IO]);
        MO in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== MO && await this.bridge.ensureJoined(MO)
      }
    }
    var uD = MO(1501);

    function kD() {
      const {
        websocketUrl: OO,
        gameNameWithVariation: DO,
        lobbyName: MO
      } = uO.gameBridge.latest("connectedGame");
      return {
        gsUrl: uD.clientSideServerUrls.getHttpUrlFromWebSocketUrl(OO),
        gameNameWithVariation: DO,
        lobbyName: MO
      }
    }
    async function aD(OO) {
      const {
        gsUrl: DO,
        gameNameWithVariation: MO,
        lobbyName: TO
      } = kD();
      return await (0, gO.postBinaryWithMetricsCookiesAndCustomResponse)(`${DO}/code/schematics`, LO.ad.schematics.toBuffer({
        gameNameWithVariation: MO,
        lobbyName: TO,
        request: JSON.stringify(OO)
      }), {
        retries: 0
      }, gO.HttpPayloadType.json)
    }
    var QD = MO(662),
      LD = MO(2236),
      gD = MO(38403);

    function zD(OO) {
      let {
        path: DO,
        revision: MO
      } = OO;
      const [SO, HO] = (0, TO.useState)(""), [IO, uO] = (0, TO.useState)(!1), [kO, aO] = (0, TO.useState)(0);
      return (0, TO.useEffect)((() => {
        let OO = !1;
        return HO(""), uO(!1), aD({
          action: "preview",
          path: DO
        }).then((DO => {
          OO || HO(`data:image/webp;base64,${DO.previewBase64}`)
        })).catch((DO => {
          console.error("Could not load schematic preview", DO), OO || uO(!0)
        })), () => {
          OO = !0
        }
      }), [DO, MO, kO]), (0, NO.jsxs)("div", {
        className: "SchematicPreview",
        children: [SO && (0, NO.jsx)("img", {
          src: SO,
          alt: `Preview of ${DO}`
        }), !SO && !IO && (0, NO.jsx)(wO.c, {
          loaderType: "Secondary"
        }), IO && (0, NO.jsxs)(NO.Fragment, {
          children: [(0, NO.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, NO.jsx)(xO.f, {
            onClick: () => {
              aO(kO + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var ED = MO(6020);

    function PD(OO) {
      var DO;
      let {
        initialPath: MO,
        onChanged: SO,
        onClose: HO
      } = OO;
      const IO = "" === MO,
        [uO, kO] = (0, TO.useState)(null),
        [aO, QO] = (0, TO.useState)(MO),
        [LO, zO] = (0, TO.useState)(!1),
        [EO, PO] = (0, TO.useState)(!1),
        [XO, pO] = (0, TO.useState)(null),
        [wO, CO] = (0, TO.useState)(!1),
        [ZO, KO] = (0, TO.useState)(""),
        UO = (0, TO.useRef)(null),
        sO = (0, TO.useRef)(!1),
        AO = (0, TO.useRef)(!0);
      (0, TO.useEffect)((() => (AO.current = !0, aD({
        action: "state"
      }).then((OO => {
        AO.current && kO(OO)
      })).catch((OO => {
        console.error("Could not load schematic assets", OO), AO.current && KO("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        AO.current = !1
      })), []);
      const RO = null === uO || void 0 === uO ? void 0 : uO.assets[MO],
        jO = Object.keys(null !== (DO = null === uO || void 0 === uO ? void 0 : uO.assets) && void 0 !== DO ? DO : {}).length,
        eO = aO.trim(),
        yO = eO ? (0, rO.b)(eO) ? null !== uO && void 0 !== uO && uO.assets[eO] && (IO || eO !== MO) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        iO = !!eO && !yO && (IO ? jO < rO.e : eO !== MO),
        YO = wO || !uO;
      async function WO(OO) {
        if (!sO.current && AO.current) {
          sO.current = !0, CO(!0), KO("");
          try {
            const DO = await aD({
              ...OO,
              expectedRevision: uO.revision
            });
            SO(DO), AO.current && HO()
          } catch (MO) {
            var DO;
            if (console.error("Schematic asset operation failed", MO), AO.current) KO(MO instanceof QD.b ? null !== (DO = MO.errorMessageForUser) && void 0 !== DO ? DO : MO.message : String(MO));
            try {
              const OO = await aD({
                action: "state"
              });
              SO(OO), AO.current && kO(OO)
            } catch (TO) {
              console.error("Could not refresh schematic assets", TO)
            }
          } finally {
            sO.current = !1, AO.current && CO(!1)
          }
        }
      }
      return (0, NO.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, NO.jsx)(OD.b, {
          children: IO ? "New schematic" : LO ? "Rename schematic" : "Schematic"
        }), ZO && (0, NO.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: ZO
        }), !uO && !ZO && (0, NO.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, NO.jsxs)("fieldset", {
          disabled: YO,
          children: [IO || LO ? (0, NO.jsxs)("label", {
            className: "SchematicField",
            children: [(0, NO.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, NO.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, NO.jsx)(LD.b, {
                className: "InputGenericPopupInput",
                defaultValue: MO,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: QO
              }, LO ? "rename" : "create")
            })]
          }) : (0, NO.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: MO
          }), (IO || LO) && yO && (0, NO.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: yO
          }), IO ? (0, NO.jsxs)(NO.Fragment, {
            children: [jO >= rO.e && (0, NO.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", rO.e, " maximum)."]
            }), EO ? (0, NO.jsxs)(NO.Fragment, {
              children: [(0, NO.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, NO.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": YO || !iO,
                children: (0, NO.jsx)(gD.c, {
                  loading: null === XO,
                  schematics: null !== XO && void 0 !== XO ? XO : [],
                  disableAutoExport: !0,
                  onSchematicPicked: OO => {
                    !YO && iO && WO({
                      action: "profile",
                      path: eO,
                      schematicId: OO.schematicId
                    })
                  }
                })
              }), (0, NO.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, NO.jsx)(xO.f, {
                  className: "InputGenericPopupButton",
                  disabled: YO,
                  onClick: () => {
                    PO(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, NO.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, NO.jsx)(xO.f, {
                className: "InputGenericPopupButton",
                disabled: YO || !iO,
                onClick: () => {
                  (0, ED.e)(UO.current)
                },
                children: "Upload Schematic"
              }), (0, NO.jsx)(xO.f, {
                className: "InputGenericPopupButton",
                disabled: YO || !iO,
                onClick: () => {
                  !async function() {
                    if (PO(!0), KO(""), !XO) try {
                      const OO = await (0, gO.postJsonWithMetricsCookiesAndJsonResponse)(`${uD.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      AO.current && pO(OO)
                    } catch (OO) {
                      console.error("Could not load profile schematics", OO), AO.current && (PO(!1), KO("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, NO.jsx)("input", {
              ref: UO,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: OO => {
                var DO;
                const MO = null === (DO = OO.target.files) || void 0 === DO ? void 0 : DO[0];
                if (OO.target.value = "", !MO) return;
                if (MO.size > rO.i) return void KO("The schematic file is too large.");
                const TO = eO;
                CO(!0);
                const SO = new FileReader;
                SO.onload = () => {
                  WO({
                    action: "upload",
                    path: TO,
                    base64: String(SO.result).split(",")[1]
                  })
                }, SO.onerror = () => {
                  console.error("Could not read schematic file", SO.error), AO.current && (CO(!1), KO("Could not read the selected file."))
                }, SO.readAsDataURL(MO)
              }
            })]
          }) : RO ? (0, NO.jsxs)(NO.Fragment, {
            children: [!LO && (0, NO.jsx)(zD, {
              path: MO,
              revision: uO.revision
            }), !LO && (0, NO.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(RO.byteSize / 1024), " KB \xb7 ", RO.dimensions.join(" \xd7 "), " blocks"]
            }), (0, NO.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: LO ? (0, NO.jsxs)(NO.Fragment, {
                children: [(0, NO.jsx)(xO.f, {
                  className: "InputGenericPopupButton",
                  disabled: YO || !iO,
                  onClick: () => {
                    WO({
                      action: "rename",
                      path: MO,
                      newPath: eO
                    })
                  },
                  children: "Rename"
                }), (0, NO.jsx)(xO.f, {
                  className: "InputGenericPopupButton",
                  disabled: YO,
                  onClick: () => {
                    zO(!1), QO(MO)
                  },
                  children: "Cancel"
                })]
              }) : (0, NO.jsxs)(NO.Fragment, {
                children: [(0, NO.jsx)(xO.f, {
                  className: "InputGenericPopupButton",
                  disabled: YO,
                  onClick: () => {
                    zO(!0)
                  },
                  children: "Rename"
                }), (0, NO.jsx)(xO.R, {
                  className: "InputGenericPopupButton",
                  disabled: YO,
                  onClick: () => {
                    WO({
                      action: "remove",
                      path: MO
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : uO && (0, NO.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function xD(OO) {
      if ("string" !== typeof OO) return null;
      try {
        const DO = JSON.parse(OO);
        return (0, RO.k)(null === DO || void 0 === DO ? void 0 : DO.worldCodeEngine) && "boolean" === typeof DO.engineLocked && function(OO) {
          if (null === OO) return !0;
          const DO = null === OO || void 0 === OO ? void 0 : OO.location;
          return "string" === typeof(null === OO || void 0 === OO ? void 0 : OO.reason) && (null === DO || "string" === typeof(null === DO || void 0 === DO ? void 0 : DO.path) && Number.isInteger(DO.line))
        }(DO.fallback) ? DO : (console.error("[CodeCollab] Malformed engine settings", OO), null)
      } catch (DO) {
        return console.error("[CodeCollab] Failed to parse engine settings", DO), null
      }
    }

    function XD(OO) {
      let {
        length: DO,
        worldCodeOtherFilesLength: MO
      } = OO;
      const {
        t: TO,
        selectedLanguage: SO
      } = (0, KO.E)(), HO = void 0 !== MO, IO = HO ? (kO = MO, (uO = DO) >= (0, eO.G)(kO) ? "full" : uO + kO >= 48e4 ? "counter" : "none") : function(OO) {
        return OO >= eO.f ? "full" : OO >= 3e4 ? "counter" : "none"
      }(DO);
      var uO, kO;
      const aO = "full" === IO ? HO ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        QO = (0, KO.q)(SO.code, aO),
        LO = (HO ? eO.O : eO.f).toLocaleString(QO),
        gO = HO ? DO + MO : DO;
      return (0, NO.jsxs)(NO.Fragment, {
        children: ["counter" === IO && (0, NO.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: TO(aO, {
            length: gO.toLocaleString(QO),
            max: LO
          })
        }), (0, NO.jsx)("div", {
          className: "full" === IO ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === IO && TO(aO, {
            max: LO
          })
        })]
      })
    }

    function pD(OO) {
      let {
        fallback: DO,
        onGoToLine: MO
      } = OO;
      const {
        t: TO
      } = (0, KO.E)(), {
        location: SO
      } = DO;
      return (0, NO.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [TO("codeEditorEngine:notice", {
          reason: DO.reason
        }), SO && (0, NO.jsxs)(NO.Fragment, {
          children: [" ", (0, NO.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              MO(SO.path, SO.line)
            },
            children: TO("codeEditorEngine:goToLine", {
              line: String(SO.line)
            })
          })]
        })]
      })
    }
    var wD = MO(42234),
      CD = MO(7863),
      ZD = MO(42268),
      KD = MO(6797),
      UD = MO(42276),
      sD = MO(42280),
      AD = MO(42293),
      RD = MO(42301),
      jD = MO(80),
      eD = MO(1109),
      yD = MO(42309);
    const iD = ["chat", "console", "worldView", "docs", "ai"],
      YD = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      WD = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      fD = ["left", "right", "top", "bottom"];

    function ND(OO) {
      return {
        ids: [OO],
        active: OO
      }
    }
    const lD = {
      left: [ND("chat")],
      right: [ND("worldView"), ND("docs"), ND("ai")],
      top: [],
      bottom: [ND("console")]
    };

    function dD(OO) {
      return "left" === OO || "right" === OO
    }

    function qD(OO, DO) {
      return fD.find((MO => OO[MO].some((OO => OO.ids.includes(DO)))))
    }

    function hD(OO, DO) {
      return OO[qD(OO, DO)].find((OO => OO.ids.includes(DO)))
    }

    function rD(OO, DO) {
      return Object.fromEntries(fD.map((MO => [MO, OO[MO].map(DO).filter((OO => OO.ids.length > 0))])))
    }

    function cD(OO, DO) {
      const MO = OO.ids.indexOf(DO);
      if (-1 === MO) return OO;
      const TO = OO.ids.filter((OO => OO !== DO));
      return {
        ids: TO,
        active: OO.active === DO ? TO[Math.min(MO, TO.length - 1)] : OO.active
      }
    }

    function JD(OO, DO, MO) {
      if ("join" in MO) return MO.join === DO ? OO : rD(OO, (OO => {
        const TO = cD(OO, DO);
        return TO.ids.includes(MO.join) ? {
          ids: [...TO.ids, DO],
          active: DO
        } : TO
      }));
      const TO = rD(OO, (OO => cD(OO, DO)));
      return TO[MO.dock].push(ND(DO)), TO
    }

    function BD(OO, DO) {
      return hD(OO, DO).active === DO ? OO : rD(OO, (OO => OO.ids.includes(DO) ? {
        ...OO,
        active: DO
      } : OO))
    }

    function mD(OO, DO) {
      return rD(OO, (OO => {
        const MO = OO.ids.filter((OO => DO.includes(OO)));
        return {
          ids: MO,
          active: MO.includes(OO.active) ? OO.active : MO[0]
        }
      }))
    }

    function FD(OO, DO) {
      return fD.every((MO => OO[MO].length === DO[MO].length && OO[MO].every(((OO, TO) => {
        const SO = DO[MO][TO];
        return OO.active === SO.active && OO.ids.length === SO.ids.length && OO.ids.every(((OO, DO) => SO.ids[DO] === OO))
      }))))
    }
    const tD = new AD.d("codeEditorPanelDocks", lD, (function(OO) {
      if ("object" !== typeof OO || null === OO) return null;
      const DO = new Set,
        MO = Object.fromEntries(fD.map((MO => {
          const TO = OO[MO],
            SO = (Array.isArray(TO) ? TO : []).flatMap((OO => {
              if ("object" !== typeof OO || null === OO) return [];
              const {
                ids: MO,
                active: TO
              } = OO, SO = (Array.isArray(MO) ? MO : []).filter((OO => !(!iD.includes(OO) || DO.has(OO)) && (DO.add(OO), !0)));
              return 0 === SO.length ? [] : [{
                ids: SO,
                active: SO.includes(TO) ? TO : SO[0]
              }]
            }));
          return [MO, SO]
        })));
      for (const TO of iD) DO.has(TO) || MO[qD(lD, TO)].push(ND(TO));
      return MO
    }));

    function oD(OO) {
      tD.set(BD(tD.get(), OO))
    }

    function vD(OO) {
      let {
        ids: DO,
        front: MO,
        closers: TO,
        activate: SO,
        onPress: HO,
        consumeClick: IO
      } = OO;
      const {
        t: uO
      } = (0, KO.E)();
      return (0, NO.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: DO.map((OO => {
          const DO = uO(YD[OO]),
            kO = TO[OO],
            aO = "worldView" === OO && OO !== MO;
          return (0, NO.jsxs)("div", {
            className: ZO()("PanelTab", {
              Front: OO === MO,
              Closable: !!kO,
              Paused: aO
            }),
            children: [(0, NO.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": OO === MO,
              "data-pad-tab": !0,
              "data-pad-selected": OO === MO ? "true" : "false",
              "data-pad-key": `panelTab-${OO}`,
              onPointerDown: HO && (DO => {
                HO(OO, DO)
              }),
              onClick: () => {
                IO() || SO(OO)
              },
              children: [HO && (0, NO.jsx)(iO.b, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, NO.jsx)(iO.b, {
                name: aO ? "pause" : WD[OO]
              }), (0, NO.jsx)("span", {
                className: "PanelTabTitle",
                children: aO ? uO("codeEditorPanels:worldPaused") : DO
              })]
            }), kO && (0, NO.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": uO("codeEditorPanels:closeTab", {
                panel: DO
              }),
              onClick: kO,
              children: (0, NO.jsx)(iO.b, {
                name: "xmark"
              })
            })]
          }, OO)
        }))
      })
    }
    const VD = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      bD = ["ai", "docs"];

    function GD(OO) {
      return OO.includes("console") ? "max(10rem, 45%)" : OO.some((OO => bD.includes(OO))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function nD(OO) {
      let {
        id: DO,
        host: MO,
        front: SO
      } = OO;
      const HO = (0, TO.useRef)(null);
      return (0, TO.useLayoutEffect)((() => {
        const OO = HO.current;
        return OO.appendChild(MO), () => {
          OO.removeChild(MO)
        }
      }), [MO]), (0, NO.jsx)("div", {
        ref: HO,
        className: ZO()("CodeEditorPanelSlot", {
          Behind: !SO
        }),
        "data-panel-id": DO
      })
    }

    function OM(OO) {
      let {
        dock: DO,
        groups: MO,
        groupKey: TO,
        size: SO,
        hostFor: HO,
        closers: IO,
        worldExpanded: uO,
        movable: kO,
        onPress: aO,
        consumeClick: QO,
        activate: LO,
        hint: gO
      } = OO;
      const EO = dD(DO),
        PO = MO.some((OO => "worldView" === OO.active)),
        xO = PO && uO,
        XO = OO => MO.some((DO => DO.ids.includes(OO)));
      return (0, NO.jsx)(yD.b, {
        side: DO,
        defaultSize: SO,
        covers: xO ? "always" : XO("worldView") || XO("ai") ? "narrow" : void 0,
        className: ZO()({
          HoldsWorld: XO("worldView")
        }),
        children: (0, NO.jsx)("div", {
          className: ZO()("CodeEditorDock", EO ? "Vertical" : "Horizontal", {
            WorldInFront: PO,
            WorldExpanded: xO,
            Movable: kO
          }),
          "data-dock": DO,
          children: MO.map(((OO, DO) => {
            const SO = DO === MO.length - 1,
              uO = OO.active,
              PO = OO.ids.length > 1,
              xO = "worldView" === uO && !PO && EO ? void 0 : 100 / MO.length + "%";
            return (0, NO.jsx)(yD.b, {
              side: SO ? void 0 : EO ? "top" : "left",
              defaultSize: SO ? void 0 : xO,
              onClose: PO ? void 0 : IO[uO],
              className: ZO()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === uO,
                Tabbed: PO
              }),
              children: (0, NO.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": uO,
                children: [PO && (0, NO.jsx)(vD, {
                  ids: OO.ids,
                  front: uO,
                  closers: IO,
                  activate: LO,
                  onPress: kO ? aO : void 0,
                  consumeClick: QO
                }), (0, NO.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: OO.ids.map((OO => (0, NO.jsx)(nD, {
                    id: OO,
                    host: HO(OO),
                    front: OO === uO
                  }, OO)))
                }), (null === gO || void 0 === gO ? void 0 : gO.front) === uO && (0, NO.jsx)(zO.b, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: gO.content
                })]
              })
            }, TO(OO))
          }))
        })
      })
    }
    const DM = 40,
      MM = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function TM(OO) {
      return [OO.left + OO.width / 2, OO.top + OO.height / 2]
    }

    function SM(OO) {
      const [DO, MO] = TM(OO);
      return {
        left: DO - 70,
        top: MO - 70,
        width: 140,
        height: 140
      }
    }

    function HM(OO, DO) {
      const {
        left: MO,
        top: TO,
        width: SO,
        height: HO
      } = OO;
      return DO ? {
        left: MO,
        top: TO + HO / 2,
        width: SO,
        height: HO / 2
      } : {
        left: MO + SO / 2,
        top: TO,
        width: SO / 2,
        height: HO
      }
    }

    function IM(OO, DO) {
      let {
        main: MO,
        centre: TO
      } = DO;
      if (dD(OO)) {
        const DO = .3 * TO.width;
        return {
          left: "left" === OO ? TO.left : TO.left + TO.width - DO,
          top: MO.top,
          width: DO,
          height: MO.height
        }
      }
      const SO = .3 * TO.height;
      return {
        left: TO.left,
        top: "top" === OO ? TO.top : TO.top + TO.height - SO,
        width: TO.width,
        height: SO
      }
    }

    function uM(OO, DO, MO, TO) {
      return dD(OO) ? MO.codeWidth + TO - DO.width < 280 : MO.code.height + TO - DO.height < 160
    }

    function kM(OO, DO, MO) {
      const [TO, SO] = TM(DO), HO = OO.filter((OO => "worldView" !== OO));
      let IO = null,
        uO = 1 / 0;
      for (const kO of HO.length > 0 ? HO : OO) {
        const OO = MO.groups[kO];
        if (OO) {
          const [DO, MO] = TM(OO), HO = Math.hypot(DO - TO, MO - SO);
          HO < uO && (IO = kO, uO = HO)
        }
      }
      return IO
    }

    function aM(OO, DO, MO, TO) {
      const SO = mD(OO, DO),
        HO = fD.flatMap((OO => SO[OO].filter((OO => !OO.ids.includes(MO))).map((OO => OO.active)))),
        IO = OO => SO[OO].filter((OO => OO.ids.some((OO => OO !== MO)))).length + 1,
        uO = qD(OO, MO),
        kO = 1 === SO[uO].length && 1 === SO[uO][0].ids.length && !!TO.docks[uO],
        aO = OO => kO && dD(OO) === dD(uO) ? dD(OO) ? TO.docks[uO].width : TO.docks[uO].height : 0,
        QO = SO[uO].some((OO => 1 === OO.ids.length && OO.ids[0] === MO)),
        LO = OO => {
          const DO = TO.docks[OO];
          if (!DO || OO === uO && QO) return !1;
          const HO = ((OO, DO) => {
            const HO = SO[OO].findIndex((OO => OO.ids.includes("worldView"))),
              IO = SO[OO][HO],
              uO = null === IO || void 0 === IO ? void 0 : IO.ids.filter((OO => OO !== MO));
            return dD(OO) && "worldView" !== MO && "worldView" === (null === uO || void 0 === uO ? void 0 : uO.join()) ? 1 === IO.ids.length && HO < SO[OO].length - 1 ? TO.groups.worldView.height : Math.min(9 * DO.width / 16, DO.height / 2) : 0
          })(OO, DO);
          return ((dD(OO) ? DO.height : DO.width) - HO) / (IO(OO) - (HO > 0 ? 1 : 0)) < 160
        },
        gO = [],
        zO = (HO, IO) => {
          var uO;
          IO ? gO.push({
            ...HO,
            place: {
              join: IO
            },
            preview: TO.groups[IO],
            keepsCodeRoom: !0
          }) : (uO = HO.place, FD(mD(JD(OO, MO, uO), DO), SO) || gO.push({
            ...HO,
            keepsCodeRoom: !1
          }))
        },
        [EO, PO] = TM(TO.main),
        [xO, XO] = TM(TO.code),
        pO = {
          left: [TO.main.left + 10 + 20, PO],
          right: [TO.main.left + TO.main.width - 10 - 20, PO],
          top: [EO, TO.main.top + 10 + 20],
          bottom: [EO, TO.main.top + TO.main.height - 10 - 20]
        };
      for (const wO of fD) {
        const OO = {
            dock: wO
          },
          DO = TO.docks[wO],
          MO = IO(wO) > 1 && DO ? HM(DO, dD(wO)) : IM(wO, TO),
          uO = (0 === SO[wO].length ? uM(wO, MO, TO, aO(wO)) : LO(wO)) ? kM(HO, MO, TO) : null,
          [kO, QO] = MM[wO];
        zO({
          key: `edge-${wO}`,
          kind: "edge",
          arrow: wO,
          x: pO[wO][0],
          y: pO[wO][1],
          place: OO,
          preview: MO
        }, uO), zO({
          key: `compass-${wO}`,
          kind: "compass",
          arrow: wO,
          x: xO + 44 * kO,
          y: XO + 44 * QO,
          place: OO,
          preview: MO
        }, uO)
      }
      for (const wO of HO) {
        const OO = TO.groups[wO];
        if (OO) {
          const [DO, MO] = TM(OO);
          gO.push({
            key: `tab-${wO}`,
            kind: "tab",
            arrow: null,
            x: DO,
            y: MO,
            place: {
              join: wO
            },
            preview: OO,
            keepsCodeRoom: !1
          })
        }
      }
      return gO
    }

    function QM(OO, DO, MO) {
      var TO, SO;
      return null !== (TO = null !== (SO = OO.find((OO => Math.abs(DO - OO.x) <= 20 && Math.abs(MO - OO.y) <= 20))) && void 0 !== SO ? SO : OO.find((OO => "tab" === OO.kind && (OO => {
        let {
          left: TO,
          top: SO,
          width: HO,
          height: IO
        } = OO;
        return DO >= TO && DO <= TO + HO && MO >= SO && MO <= SO + IO
      })(OO.preview)))) && void 0 !== TO ? TO : null
    }
    const LM = {
      left: {
        name: "arrow-left"
      },
      right: {
        name: "arrow-left",
        flip: "horizontal"
      },
      top: {
        name: "arrow-up"
      },
      bottom: {
        name: "arrow-up",
        flip: "vertical"
      }
    };

    function gM(OO) {
      let {
        drag: DO
      } = OO;
      const {
        t: MO
      } = (0, KO.E)(), {
        main: TO,
        guides: SO,
        target: HO
      } = DO, IO = OO => ({
        left: OO.left - TO.left,
        top: OO.top - TO.top,
        width: OO.width,
        height: OO.height
      }), uO = SO.some((OO => "compass" === OO.kind)), kO = DO.x - TO.left > TO.width - 200;
      return (0, NO.jsxs)("div", {
        className: "PanelDockGuides",
        children: [HO && (0, NO.jsx)("div", {
          className: "PanelDockPreview",
          style: IO(HO.preview)
        }), uO && (0, NO.jsx)(zO.b, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: IO(SM(DO.code))
        }), SO.map((OO => {
          const DO = OO.arrow && LM[OO.arrow];
          return (0, NO.jsxs)("div", {
            className: ZO()("PanelDockGuide", `PanelDockGuide-${OO.kind}`, {
              Targeted: OO === HO
            }),
            style: IO({
              left: OO.x - 20,
              top: OO.y - 20,
              width: DM,
              height: DM
            }),
            children: [DO && (0, NO.jsx)(iO.b, {
              name: DO.name,
              flip: DO.flip
            }), !DO && (0, NO.jsx)(iO.b, {
              name: "layer-group"
            })]
          }, OO.key)
        })), (0, NO.jsxs)(zO.b, {
          level: 2,
          className: ZO()("PanelDockDragLabel", {
            Left: kO
          }),
          style: {
            left: DO.x - TO.left,
            top: DO.y - TO.top
          },
          children: [MO(YD[DO.id]), HO && "join" in HO.place && (0, NO.jsx)("div", {
            className: "PanelDockDragNote",
            children: MO(HO.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: MO(YD[HO.place.join])
            })
          })]
        })]
      })
    }
    var zM = MO(50),
      EM = MO(2146),
      PM = MO(2341);

    function xM(OO, DO) {
      (0, TO.useEffect)((() => {
        if (!OO) return;
        const MO = OO => {
          if ("Escape" === OO.key) {
            if (!(0, EM.y)(DO)) return;
            OO.stopPropagation(), OO.preventDefault(), DO()
          } else MO = OO.code, Object.entries(pO.w).some((OO => {
            let [DO, TO] = OO;
            const SO = zM.d[DO];
            return SO.includes("ui") && !SO.includes("core") && TO.includes(MO)
          })) && !(0, PM.isTextEntry)(OO.target) && OO.preventDefault();
          var MO
        };
        window.addEventListener("keydown", MO, !0);
        const TO = (0, EM.r)(DO);
        return () => {
          window.removeEventListener("keydown", MO, !0), TO()
        }
      }), [OO, DO])
    }

    function XM(OO) {
      const {
        left: DO,
        top: MO,
        width: TO,
        height: SO
      } = OO.getBoundingClientRect();
      return {
        left: DO,
        top: MO,
        width: TO,
        height: SO
      }
    }

    function pM(OO) {
      var DO, MO;
      const TO = XM(OO.querySelector(".CodeEditorCentreRow")),
        SO = {
          main: XM(OO),
          centre: XM(OO.querySelector(".CodeEditorCentre")),
          code: TO,
          codeWidth: TO.width - (null !== (DO = null === (MO = OO.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === MO ? void 0 : MO.getBoundingClientRect().width) && void 0 !== DO ? DO : 0),
          docks: {},
          groups: {}
        };
      for (const HO of OO.querySelectorAll("[data-dock]")) SO.docks[HO.dataset.dock] = XM(HO);
      for (const HO of OO.querySelectorAll("[data-group-front]")) SO.groups[HO.dataset.groupFront] = XM(HO);
      return SO
    }

    function wM(OO, DO, MO) {
      const [SO, HO] = (0, TO.useState)(null), IO = (0, TO.useRef)({
        layout: OO,
        shown: DO,
        onDrop: MO
      });
      IO.current = {
        layout: OO,
        shown: DO,
        onDrop: MO
      };
      const uO = (0, TO.useRef)(null),
        kO = (0, TO.useRef)(!1);
      xM(null !== SO, (0, TO.useCallback)((() => {
        var OO;
        null === (OO = uO.current) || void 0 === OO || OO.call(uO)
      }), []));
      const aO = (0, TO.useCallback)(((OO, DO) => {
        if (0 !== DO.button || uO.current) return;
        DO.preventDefault();
        const MO = DO.currentTarget,
          TO = MO.closest(".CodeEditorMainArea"),
          {
            pointerId: SO,
            clientX: aO,
            clientY: QO
          } = DO;
        let LO = null;
        kO.current = !1;
        const gO = DO => {
            if (DO.pointerId === SO) {
              if (!LO) {
                if (Math.hypot(DO.clientX - aO, DO.clientY - QO) < 6) return;
                const {
                  layout: MO,
                  shown: SO
                } = IO.current, HO = pM(TO);
                LO = {
                  id: OO,
                  x: 0,
                  y: 0,
                  main: HO.main,
                  code: HO.code,
                  guides: aM(MO, SO, OO, HO),
                  target: null
                }, kO.current = !0
              }
              DO.preventDefault(), LO = {
                ...LO,
                x: DO.clientX,
                y: DO.clientY,
                target: QM(LO.guides, DO.clientX, DO.clientY)
              }, HO(LO)
            }
          },
          zO = DO => {
            if (DO.pointerId !== SO) return;
            const MO = LO && QM(LO.guides, DO.clientX, DO.clientY);
            xO(), PO(), MO && IO.current.onDrop(OO, MO.place, MO.keepsCodeRoom)
          },
          EO = OO => {
            OO.pointerId === SO && XO()
          },
          PO = () => {
            setTimeout((() => {
              kO.current = !1
            }))
          },
          xO = () => {
            uO.current = null, window.removeEventListener("pointermove", gO), window.removeEventListener("pointerup", zO), window.removeEventListener("lostpointercapture", EO), MO.isConnected && MO.hasPointerCapture(SO) && MO.releasePointerCapture(SO), HO(null)
          },
          XO = () => {
            xO(), kO.current && window.addEventListener("pointerup", PO, {
              once: !0
            })
          };
        uO.current = XO, MO.setPointerCapture(SO), window.addEventListener("pointermove", gO), window.addEventListener("pointerup", zO), window.addEventListener("lostpointercapture", EO)
      }), []);
      return {
        drag: SO,
        press: aO,
        consumeClick: (0, TO.useCallback)((() => kO.current), [])
      }
    }

    function CM() {
      const OO = (0, eD.r)(yD.c),
        [DO, MO] = (0, AD.t)(tD),
        TO = OO ? lD : DO,
        SO = FD(TO, lD) ? null : () => {
          MO(lD)
        };
      return {
        narrow: OO,
        layout: TO,
        setLayout: MO,
        reset: SO
      }
    }

    function ZM(OO) {
      const {
        layout: DO
      } = CM();
      return function(OO, DO) {
        const MO = mD(OO, DO);
        return fD.flatMap((OO => MO[OO].map((OO => OO.active))))
      }(DO, OO)
    }

    function KM(OO) {
      let {
        panels: DO,
        worldExpanded: MO,
        children: SO
      } = OO;
      const {
        t: HO
      } = (0, KO.E)(), {
        narrow: IO,
        layout: uO,
        setLayout: kO
      } = CM(), aO = !IO && !MO, QO = iD.filter((OO => !1 !== DO[OO])), LO = OO => DO[OO], [gO] = (0, TO.useState)((() => new Map)), zO = (0, TO.useRef)(uO), EO = (0, TO.useRef)(null);
      FD(zO.current, uO) || (EO.current ??= function(OO) {
        const DO = [],
          MO = document.activeElement;
        let TO = null;
        for (const SO of OO) {
          for (const OO of SO.querySelectorAll("*")) 0 === OO.scrollTop && 0 === OO.scrollLeft || DO.push([OO, OO.scrollTop, OO.scrollLeft]);
          MO instanceof HTMLElement && SO.contains(MO) && (TO = () => MO)
        }
        return () => {
          var OO, MO;
          for (const [TO, SO, HO] of DO) TO.scrollTop = SO, TO.scrollLeft = HO;
          null === (OO = TO) || void 0 === OO || null === (MO = OO()) || void 0 === MO || MO.focus({
            preventScroll: !0
          })
        }
      }(gO.values())), (0, TO.useLayoutEffect)((() => {
        var OO;
        zO.current = uO, null === (OO = EO.current) || void 0 === OO || OO.call(EO), EO.current = null
      }), [uO]);
      const [PO, xO] = (0, TO.useState)(null);
      (0, TO.useEffect)((() => {
        if (!PO) return;
        const OO = setTimeout((() => {
          xO(null)
        }), 5e3);
        return () => {
          clearTimeout(OO)
        }
      }), [PO]);
      const XO = (0, TO.useCallback)(((OO, DO) => {
          xO({
            front: OO,
            content: HO("codeEditorPanels:joinedForCode", {
              panel: HO(YD[OO]),
              group: HO(YD[DO])
            })
          })
        }), [HO]),
        pO = (0, TO.useCallback)(((OO, DO, MO) => {
          kO(JD(tD.get(), OO, DO)), MO && "join" in DO && XO(OO, DO.join)
        }), [kO, XO]),
        {
          drag: wO,
          press: CO,
          consumeClick: UO
        } = wM(uO, QO, pO),
        sO = (0, TO.useRef)(null);
      sO.current = (OO, DO) => {
        const MO = DO.target;
        aO && MO.closest("[data-panel-drag]") && !MO.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && CO(OO, DO)
      };
      const AO = OO => {
          let DO = gO.get(OO);
          return DO || (DO = document.createElement("div"), DO.className = "CodeEditorPanelHost", DO.addEventListener("pointerdown", (DO => {
            sO.current(OO, DO)
          })), gO.set(OO, DO)), DO
        },
        RO = (OO, DO) => {
          const MO = function(OO, DO, MO, TO) {
            const SO = qD(OO, MO),
              HO = mD(OO, DO)[SO],
              IO = TO.groups[MO];
            if (!HO.some((OO => 1 === OO.ids.length && OO.ids[0] === MO)) || !IO) return null;
            const uO = dD(SO);
            return (HO.length > 1 ? (uO ? IO.height : IO.width) < 160 : uO ? TO.codeWidth < 280 : TO.code.height < 160) ? kM(Object.keys(TO.groups).filter((OO => OO !== MO)), IO, TO) : null
          }(DO, QO, OO, pM(AO(OO).closest(".CodeEditorMainArea")));
          return MO ? (XO(OO, MO), JD(DO, OO, {
            join: MO
          })) : DO
        },
        jO = (0, TO.useRef)(null),
        eO = QO.join();
      (0, TO.useLayoutEffect)((() => {
        const OO = jO.current;
        jO.current = QO;
        const DO = QO.filter((DO => OO && !OO.includes(DO)));
        if (IO || 0 === DO.length) return;
        const MO = tD.get(),
          TO = DO.reduce(BD, MO),
          SO = 1 === DO.length ? RO(DO[0], TO) : TO;
        FD(SO, MO) || kO(SO)
      }), [eO, IO]);
      const yO = Object.fromEntries(QO.map((OO => [OO, LO(OO).close]))),
        iO = mD(uO, QO),
        YO = OO => hD(uO, OO.ids[0]).ids[0],
        WO = function(OO) {
          const DO = DO => OO[DO].flatMap((OO => OO.ids)),
            MO = OO => {
              const MO = DO(OO);
              return MO.length > 0 ? VD.find((OO => {
                let [DO] = OO;
                return MO.includes(DO)
              }))[1] : "0px"
            },
            TO = DO("left").some((OO => "chat" !== OO));
          return {
            left: MO("left"),
            right: TO ? `min(${MO("right")}, calc(70% - ${MO("left")}))` : MO("right"),
            top: GD(DO("top")),
            bottom: GD(DO("bottom"))
          }
        }(iO),
        fO = OO => iO[OO].length > 0 && (0, NO.jsx)(OM, {
          dock: OO,
          groups: iO[OO],
          groupKey: YO,
          size: WO[OO],
          hostFor: AO,
          closers: yO,
          worldExpanded: MO,
          movable: aO,
          onPress: CO,
          consumeClick: UO,
          activate: oD,
          hint: PO
        });
      return (0, NO.jsxs)(NO.Fragment, {
        children: [fO("left"), (0, NO.jsxs)("div", {
          className: ZO()("CodeEditorCentre", {
            HoldsWorld: [...iO.top, ...iO.bottom].some((OO => OO.ids.includes("worldView")))
          }),
          children: [fO("top"), (0, NO.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: SO
          }), fO("bottom")]
        }), fO("right"), wO && (0, NO.jsx)(gM, {
          drag: wO
        }), QO.map((OO => (0, jD.createPortal)(LO(OO).content, AO(OO), OO)))]
      })
    }

    function UM(OO) {
      let {
        label: DO,
        hint: MO
      } = OO;
      return (0, NO.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, NO.jsx)("span", {
          children: DO
        }), (0, NO.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: MO
        })]
      })
    }

    function sM(OO) {
      let {
        label: DO,
        hint: MO,
        checked: TO,
        onChange: SO
      } = OO;
      return (0, NO.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, NO.jsx)(UM, {
          label: DO,
          hint: MO
        }), (0, NO.jsx)(KD.c, {
          checked: TO,
          onChange: OO => {
            SO(OO.target.checked)
          }
        })]
      })
    }

    function AM(OO) {
      let {
        setting: DO,
        label: MO,
        hint: TO
      } = OO;
      const [SO, HO] = (0, AD.t)(DO);
      return (0, NO.jsx)(sM, {
        label: MO,
        hint: TO,
        checked: SO,
        onChange: HO
      })
    }

    function RM() {
      const {
        t: OO
      } = (0, KO.E)(), DO = (0, ZD.d)(), MO = (0, ZD.h)();
      return DO ? (0, NO.jsx)(NO.Fragment, {
        children: ["logs", "errors"].map((TO => {
          var SO;
          const HO = wD.q[TO],
            IO = DO.state.rules.find((OO => OO.key === HO));
          return IO ? (0, NO.jsx)(sM, {
            label: OO("logs" === TO ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: OO("codeEditorConsole:inChatHint"),
            checked: null !== (SO = MO.get(HO)) && void 0 !== SO ? SO : !0 === IO.value,
            onChange: OO => {
              MO.hold(HO, OO, DO.send({
                type: "setRule",
                key: HO,
                value: OO
              }, `rule:${HO}`))
            }
          }, HO) : null
        }))
      }) : null
    }

    function jM() {
      const {
        t: OO
      } = (0, KO.E)(), {
        reset: DO
      } = CM();
      return DO ? (0, NO.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, NO.jsx)(UM, {
          label: OO("codeEditorPanels:panelLayout"),
          hint: OO("codeEditorPanels:panelLayoutHint")
        }), (0, NO.jsx)(xO.i, {
          className: "CodeEditorButton",
          onClick: DO,
          children: OO("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function eM(OO) {
      let {
        engine: DO,
        onSetEngine: MO,
        aiHints: TO,
        isWorldCode: SO,
        variation: HO
      } = OO;
      const {
        t: IO
      } = (0, KO.E)(), [uO] = (0, AD.t)(AD.f), {
        answer: kO,
        hasPlayer: aO
      } = (0, sD.f)(UD.h);
      return (0, NO.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, NO.jsx)(OD.b, {
          children: IO("codeEditor:moreOptions")
        }), DO && (0, NO.jsx)(sM, {
          label: IO("codeEditorEngine:toggle"),
          hint: IO("codeEditorEngine:toggleHint"),
          checked: "ses" === DO,
          onChange: OO => {
            MO(OO ? "ses" : "quickjs")
          }
        }), TO && (0, NO.jsx)(sM, {
          label: IO("codeEditorAiHints:toggle"),
          hint: IO("codeEditorAiHints:toggleHint"),
          checked: TO.shown,
          onChange: TO.setShown
        }), TO && aO && (0, NO.jsx)(sM, {
          label: IO("aiHelperSafetyCheck:toggle"),
          hint: IO("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === kO,
          onChange: RD.d
        }), TO && AD.f.canChange && (0, NO.jsx)(sM, {
          label: IO("codeEditorAiKeySafetyCheck:toggle"),
          hint: IO("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: uO,
          onChange: RD.b
        }), (0, NO.jsx)(AM, {
          setting: AD.k,
          label: IO("codeEditorConsole:errorNotes"),
          hint: IO("codeEditorConsole:errorNotesHint")
        }), (0, NO.jsx)(AM, {
          setting: AD.o,
          label: IO("codeEditorConsole:logNotes"),
          hint: IO("codeEditorConsole:logNotesHint")
        }), SO && (0, NO.jsx)(AM, {
          setting: AD.s,
          label: IO("codeEditorWhatRan:toggle"),
          hint: IO("codeEditorWhatRan:toggleHint")
        }), (0, NO.jsx)(RM, {}), (0, NO.jsx)(jM, {}), HO && (0, NO.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, NO.jsx)(CD.g, {
            label: "codeEditor:variationLabel",
            children: (0, NO.jsx)(LD.b, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: HO.name,
              onValueChange: HO.setName,
              onEnter: HO.reload
            })
          }), (0, NO.jsx)(xO.A, {
            className: "CodeEditorButton",
            onClick: HO.reload,
            children: IO("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var yM = MO(1812),
      iM = MO(38687),
      YM = MO(38696);

    function WM(OO) {
      let {
        close: DO
      } = OO;
      const {
        t: MO
      } = (0, KO.E)(), TO = [{
        name: MO("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: MO("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: MO("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, NO.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, NO.jsx)(OD.b, {
          children: MO("codeEditor:tutorialsTitle")
        }), (0, NO.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: TO.map((OO => (0, NO.jsx)(xO.f, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              DO(), (0, YM.L)(OO.tutorial)
            },
            children: OO.name
          }, OO.tutorial)))
        })]
      })
    }
    var fM = MO(27);

    function NM() {
      const {
        t: OO
      } = (0, KO.E)();
      return (0, NO.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, NO.jsx)("p", {
          children: OO("winterGameJam:enter")
        }), (0, NO.jsx)("p", {
          children: OO("winterGameJam:prize")
        })]
      })
    }
    const lM = "winterGameJamPopupShown",
      dM = ["welcome", "docsOverview", "aiHelperOverview"];

    function qM(OO) {
      let {
        onExport: DO
      } = OO;
      const {
        t: MO
      } = (0, KO.E)(), SO = (0, TO.useRef)(null), HO = (0, TO.useRef)(DO);
      HO.current = DO;
      const IO = () => {
        fM.g.setItem(lM, !0), SO.current = function(OO) {
          let {
            onPublish: DO
          } = OO;
          return WO.NotificationProvider.showCustomPopup({
            body: OO => (0, NO.jsx)(YO.h, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, NO.jsx)(NM, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  OO(), DO()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: BO.c
          })
        }({
          onPublish: () => {
            HO.current("Holiday")
          }
        })
      };
      return (0, TO.useEffect)((() => {
        const OO = () => {
          !0 === fM.g.getItem(lM) || dM.some((OO => null !== (0, YM.l)(OO))) || WO.NotificationProvider.hasPopup() || IO()
        };
        let DO = setTimeout(OO, 0);
        const MO = () => {
            clearTimeout(DO), DO = setTimeout(OO, 0)
          },
          TO = (0, YM.P)(MO),
          HO = WO.NotificationProvider.subscribePopupChanges(MO);
        return () => {
          var OO;
          clearTimeout(DO), TO(), HO(), null === (OO = SO.current) || void 0 === OO || OO.tearDownNotification()
        }
      }), []), (0, NO.jsxs)(xO.f, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: MO("winterGameJam:button"),
        onClick: IO,
        children: [(0, NO.jsx)(iO.b, {
          name: "snowflake"
        }), (0, NO.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: MO("winterGameJam:button")
        })]
      })
    }
    var hM = MO(718),
      rM = MO(2558),
      cM = MO(41874),
      JM = MO(5492);
    const BM = (0, TO.forwardRef)((function(OO, DO) {
      let {
        value: MO,
        onChange: TO,
        onSubmit: SO,
        placeholder: HO,
        maxLength: IO,
        rows: uO = 2,
        allowNewLines: kO = !1,
        onKeyDown: aO,
        before: QO
      } = OO;
      const {
        t: LO
      } = (0, KO.E)(), gO = "" !== MO.trim(), zO = () => {
        gO && SO()
      };
      return (0, NO.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [QO, (0, NO.jsx)("textarea", {
          ref: DO,
          className: "PanelPromptInput",
          value: MO,
          maxLength: IO,
          rows: uO,
          placeholder: HO,
          spellCheck: !1,
          autoComplete: "off",
          onChange: OO => {
            TO(kO ? OO.target.value : OO.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: OO => {
            OO.nativeEvent.isComposing || 229 === OO.nativeEvent.keyCode ? OO.stopPropagation() : "Escape" !== OO.key && (OO.stopPropagation(), null === aO || void 0 === aO || aO(OO), OO.defaultPrevented || "Enter" !== OO.key || kO && OO.shiftKey || (OO.preventDefault(), zO()))
          }
        }), (0, NO.jsx)(xO.f, {
          className: "PanelPromptSend",
          disabled: !gO,
          onClick: zO,
          ariaLabel: LO("codeEditorPanels:send"),
          children: (0, NO.jsx)(iO.b, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function mM(OO) {
      let {
        inputRef: DO
      } = OO;
      const {
        t: MO
      } = (0, KO.E)(), {
        messages: SO,
        reportedPlayers: HO,
        channel: IO
      } = (0, JM.t)(), [uO, kO] = (0, TO.useState)(""), aO = (0, TO.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, NO.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, NO.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, NO.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: MO("codeEditorChat:title")
          })
        }), 0 === SO.length ? (0, NO.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: MO("codeEditorChat:empty")
        }) : (0, NO.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, NO.jsx)(cM.b, {
            messages: SO,
            reportedPlayers: HO
          })
        }), (0, NO.jsx)(BM, {
          ref: DO,
          value: uO,
          onChange: kO,
          onSubmit: () => {
            (0, JM.p)(uO), kO(""), aO.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: yO.ad,
          rows: 1,
          placeholder: IO ? MO("touchOnly" === (0, hM.c)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: IO.channelName
          }) : MO("codeEditorChat:placeholder"),
          before: IO && (0, NO.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: IO.elementBgColor
            },
            onClick: () => {
              JM.d.selectNextChannel(), DO.current.focus()
            },
            children: (0, NO.jsx)(rM.d, {
              text: IO.elementContent
            })
          }),
          onKeyDown: OO => {
            const DO = uO === aO.current.text;
            if ("ArrowUp" !== OO.key && "ArrowDown" !== OO.key || !DO && "" !== uO) "Tab" === OO.key && !OO.shiftKey && IO && (OO.preventDefault(), JM.d.selectNextChannel());
            else {
              OO.preventDefault();
              const MO = DO ? aO.current.stepsBack : 0;
              aO.current = (0, JM.l)(MO + ("ArrowUp" === OO.key ? 1 : -1)), kO(aO.current.text)
            }
          }
        })]
      })
    }
    var FM = MO(13),
      tM = MO(2564),
      oM = MO(1624);
    class vM {
      constructor(OO, DO, MO) {
        this.measure = OO, this.apply = DO, this.now = MO, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var OO, DO;
        return null !== (OO = null === (DO = this.last) || void 0 === DO ? void 0 : DO.rect) && void 0 !== OO ? OO : null
      }
      sync() {
        const OO = function(OO) {
          const DO = Math.round(OO.left),
            MO = Math.round(OO.top);
          return {
            left: DO,
            top: MO,
            width: Math.round(OO.right) - DO,
            height: Math.round(OO.bottom) - MO
          }
        }(this.measure());
        if (OO.width <= 0 || OO.height <= 0) return;
        const DO = this.now(),
          MO = this.last;
        let TO = {
          width: OO.width,
          height: OO.height
        };
        null === MO || OO.width === MO.rect.width && OO.height === MO.rect.height || (this.resizing = DO - this.resizedAt < 100, this.resizedAt = DO);
        const SO = null !== MO && this.resizing && DO - this.resizedAt < 100 && (OO.width !== MO.bufferSize.width || OO.height !== MO.bufferSize.height);
        SO && (this.stretchedAt ??= DO), SO && DO - this.stretchedAt < 250 ? TO = MO.bufferSize : this.stretchedAt = null;
        const HO = {
          rect: OO,
          bufferSize: TO
        };
        var IO, uO;
        null !== MO && (uO = HO, (IO = MO).rect.left === uO.rect.left && IO.rect.top === uO.rect.top && IO.rect.width === uO.rect.width && IO.rect.height === uO.rect.height && IO.bufferSize.width === uO.bufferSize.width && IO.bufferSize.height === uO.bufferSize.height) || (this.last = HO, this.apply(HO))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function VM(OO) {
      const {
        style: DO
      } = document.documentElement;
      for (const [MO, TO] of [
          ["--worldViewLeft", null === OO || void 0 === OO ? void 0 : OO.left],
          ["--worldViewTop", null === OO || void 0 === OO ? void 0 : OO.top],
          ["--worldViewWidth", null === OO || void 0 === OO ? void 0 : OO.width],
          ["--worldViewHeight", null === OO || void 0 === OO ? void 0 : OO.height]
        ]) void 0 === TO ? DO.removeProperty(MO) : DO.setProperty(MO, `${TO}px`)
    }
    var bM = MO(1609);

    function GM(OO) {
      return (0, bM.o)().some((DO => DO !== OO))
    }

    function nM(OO, DO) {
      return OO.map((OO => DO ? String(OO) : OO.toFixed(1))).join(", ")
    }

    function OT(OO) {
      let {
        freeCamera: DO,
        picking: MO,
        hovered: SO
      } = OO;
      const {
        t: HO
      } = (0, KO.E)(), IO = (0, TO.useRef)(null), kO = (0, TO.useRef)(null);
      return (0, TO.useEffect)((() => {
        const OO = (OO, DO) => {
            OO.textContent !== DO && (OO.textContent = DO)
          },
          MO = () => {
            const MO = DO ? uO.gameBridge.lookup("freeCameraPos", null) : null;
            OO(IO.current, nM(null !== MO && void 0 !== MO ? MO : uO.gameBridge.lookup("localPos", null), !1));
            const TO = uO.gameBridge.lookup("targetedBlockPos", null);
            OO(kO.current, TO ? nM(TO, !0) : "-")
          };
        return MO(), (0, oM._)(MO)
      }), [DO]), (0, NO.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, NO.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: HO(DO ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, NO.jsx)("span", {
          ref: IO
        }), (0, NO.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: HO("codeEditorWorld:lookingAt")
        }), (0, NO.jsx)("span", {
          ref: kO,
          hidden: MO
        }), MO && (0, NO.jsxs)(NO.Fragment, {
          children: [(0, NO.jsx)("span", {
            children: SO ? nM(SO.pos, !0) : "-"
          }), SO && (0, NO.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: SO.name
          })]
        })]
      })
    }
    var DT = MO(42317),
      MT = MO(1957);

    function TT(OO) {
      const DO = OO.currentTarget.getBoundingClientRect();
      return {
        x: (OO.clientX - DO.left) / DO.width,
        y: (OO.clientY - DO.top) / DO.height
      }
    }

    function ST(OO) {
      const [DO, MO] = (0, TO.useState)(!1), [SO, HO] = (0, TO.useState)(null), IO = (0, TO.useRef)(null);
      (0, TO.useEffect)((() => {
        if (!DO) return;
        let OO = null,
          MO = null,
          TO = 1 / 0;
        const SO = (0, oM.W)((DO => {
          TO += DO;
          const SO = IO.current;
          if (SO === MO && TO < 100) return;
          MO = SO, TO = 0;
          const kO = SO && uO.gameBridge.lookup("blockAtViewPoint", SO);
          var aO, QO;
          (aO = kO) === (QO = OO) || null !== aO && null !== QO && aO.name === QO.name && (0, DT.e)(aO.pos, QO.pos) && (0, DT.e)(aO.normal, QO.normal) || (OO = kO, HO(kO), uO.gameBridge.send("setBlockHighlight", kO))
        }));
        return () => {
          SO(), null !== OO && uO.gameBridge.send("setBlockHighlight", null), HO(null)
        }
      }), [DO]);
      const kO = (0, TO.useCallback)((() => {
        MO(!1)
      }), []);
      xM(DO, kO);
      const aO = TO => {
          if (!DO) return;
          const SO = uO.gameBridge.lookup("blockAtViewPoint", TT(TO));
          null !== SO && (MO(!1), OO(SO.pos))
        },
        QO = DO ? (0, MT.d)(aO, "pointerup") : null,
        LO = {
          onPointerDown: OO => {
            null === QO || void 0 === QO || QO.onPointerDown(OO)
          },
          onPointerMove: OO => {
            IO.current = TT(OO)
          },
          onPointerLeave: () => {
            IO.current = null
          },
          onPointerUp: null === QO || void 0 === QO ? void 0 : QO.onPointerUp,
          onClick: OO => {
            "pointerType" in OO.nativeEvent && "touch" === OO.nativeEvent.pointerType || aO(OO)
          }
        };
      return {
        picking: DO,
        setPicking: MO,
        hovered: SO,
        slotHandlers: LO
      }
    }

    function HT(OO) {
      uO.gameBridge.send("setFreeCameraMovesFly", OO)
    }

    function IT(OO) {
      let {
        shown: DO,
        inView: MO,
        setShown: IO,
        canInsertCode: uO,
        unlock: kO
      } = OO;
      const {
        t: aO
      } = (0, KO.E)(), {
        isTouchScreen: LO
      } = (0, FM.n)(["isTouchScreen"]), gO = (0, TO.useRef)(null), zO = (0, TO.useCallback)((() => {
        var OO;
        null === (OO = gO.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === OO || OO.focus()
      }), []), {
        control: EO,
        take: XO,
        release: pO,
        blocked: wO
      } = function(OO, DO) {
        const [MO, SO] = (0, TO.useState)("none"), IO = (0, TO.useRef)("none"), [uO, kO] = (0, TO.useState)(!1), aO = OO => {
          IO.current = OO, SO(OO)
        }, QO = (0, TO.useCallback)((() => {
          const MO = IO.current;
          "none" !== MO && (aO("none"), (0, bM.s)(DO.request), "mouse" === MO && OO())
        }), [OO, DO]), LO = (0, TO.useCallback)((OO => {
          GM(DO.request) ? kO(!0) : (aO("mouse" === OO && "touchOnly" !== (0, hM.c)() ? "mouse" : "touch"), (0, bM.p)(DO.request))
        }), [DO]);
        return (0, HO.f)("pointerLockUpdate", (OO => {
          OO && "touch" === IO.current && "touchOnly" !== (0, hM.c)() ? aO("mouse") : OO || "mouse" !== IO.current || QO()
        })), (0, TO.useEffect)((() => {
          if (!uO) return;
          const OO = () => {
            GM(DO.request) || kO(!1)
          };
          return OO(), (0, bM.l)(OO)
        }), [uO, DO]), xM("none" !== MO, QO), (0, TO.useEffect)((() => {
          if ("none" === MO) return;
          const OO = OO => {
            (0, PM.isTextEntry)(OO.target) && QO()
          };
          return document.addEventListener("focusin", OO), () => {
            document.removeEventListener("focusin", OO)
          }
        }), [MO, QO]), (0, TO.useEffect)((() => (document.addEventListener("pointerlockerror", QO), () => {
          document.removeEventListener("pointerlockerror", QO)
        })), [QO]), (0, TO.useEffect)((() => () => {
          "none" !== IO.current && DO.wanted() && (0, bM.s)(DO.request)
        }), [DO]), {
          control: MO,
          take: LO,
          release: QO,
          blocked: uO
        }
      }(zO, kO), CO = (0, eD.r)(yD.c);
      (0, TO.useEffect)((() => {
        "touch" !== EO || "shown" !== DO || CO ? "none" === EO && "expanded" === DO && IO("shown") : IO("expanded")
      }), [EO, CO]),
      function(OO, DO, MO) {
        const SO = (0, TO.useRef)(DO);
        SO.current = DO;
        const HO = (0, TO.useRef)(null);
        (0, TO.useLayoutEffect)((() => {
          if (!MO) return;
          const DO = new vM((() => OO.current.getBoundingClientRect()), (OO => {
            var DO;
            "none" !== SO.current && VM(null !== (DO = null === OO || void 0 === OO ? void 0 : OO.rect) && void 0 !== DO ? DO : null), (0, oM.fb)().setGameView(OO)
          }), (() => performance.now()));
          HO.current = DO, DO.sync();
          const TO = (0, oM.U)((() => {
            DO.sync()
          }));
          return () => {
            TO(), FM.e.set({
              worldPanelHud: null
            }), DO.stop(), HO.current = null
          }
        }), [OO, MO]), (0, TO.useLayoutEffect)((() => {
          const OO = HO.current;
          OO && (OO.sync(), VM("none" === DO ? null : OO.rect), FM.e.set({
            worldPanelHud: DO
          }))
        }), [DO, MO])
      }(gO, "touch" === EO ? "touchControls" : "none", MO), (0, TO.useEffect)((() => {
        MO || pO()
      }), [MO, pO]);
      const {
        picking: UO,
        setPicking: sO,
        hovered: AO,
        slotHandlers: {
          onPointerDown: RO,
          ...jO
        }
      } = ST((OO => {
        SO.k.kL("CodeEditorInsertText", {
          text: `[${OO.join(", ")}]`,
          focus: !LO
        }), (0, yD.c)() && IO("hidden")
      })), eO = function() {
        const {
          allowed: OO,
          movesFly: DO
        } = (0, QO.i)("freeCamera"), MO = (0, TO.useRef)(DO), SO = (0, TO.useRef)(DO);
        return SO.current !== DO && (SO.current = DO, MO.current = DO), (0, TO.useEffect)((() => () => {
          MO.current && HT(!1)
        }), []), {
          allowed: OO,
          on: DO,
          toggle: () => {
            MO.current = !DO, HT(!DO)
          }
        }
      }(), yO = (0, PO.i)("hideCoordinates"), YO = (0, QO.i)("localPlayerAlive"), WO = !YO || wO;
      (0, TO.useEffect)((() => {
        YO || pO()
      }), [YO, pO]), (0, TO.useEffect)((() => {
        !WO && uO && MO || sO(!1)
      }), [WO, uO, MO, sO]);
      const fO = eO.on ? xO.m : xO.f,
        lO = UO ? xO.m : xO.f;
      return (0, NO.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, NO.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, NO.jsx)("span", {
            className: "WorldPanelTitle",
            children: aO("codeEditorWorld:title")
          }), "touch" === EO && !CO && (0, NO.jsx)(xO.f, {
            className: "WorldPanelButton",
            onClick: pO,
            children: aO("codeEditorWorld:backToCode")
          }), !WO && eO.allowed && !LO && (0, NO.jsx)(yM.d, {
            tooltipInner: aO("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, NO.jsx)(fO, {
              className: "WorldPanelButton",
              ariaPressed: eO.on,
              ariaLabel: aO("codeEditorWorld:freeCamera"),
              onClick: eO.toggle,
              children: (0, NO.jsx)(iO.b, {
                name: "video"
              })
            })
          }), !WO && uO && (0, NO.jsx)(yM.d, {
            tooltipInner: aO("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, NO.jsxs)(lO, {
              className: "WorldPanelButton",
              ariaPressed: UO,
              onClick: () => {
                pO(), sO(!UO)
              },
              children: [(0, NO.jsx)(iO.b, {
                name: "crosshairs"
              }), aO("codeEditorWorld:pick")]
            })
          })]
        }), !yO && (0, NO.jsx)(OT, {
          freeCamera: eO.on,
          picking: UO,
          hovered: AO
        }), (0, NO.jsxs)("div", {
          ref: gO,
          className: ZO()("WorldPanelSlot", {
            TouchControl: "touch" === EO,
            Picking: UO
          }),
          onPointerDown: OO => {
            0 !== OO.button || WO || UO || XO(OO.pointerType), RO(OO)
          },
          ...jO,
          children: [!WO && !UO && (0, NO.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !WO && "touch" !== EO && (0, NO.jsxs)("div", {
            className: "WorldPanelHint",
            children: [UO && aO(LO ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !UO && "none" === EO && !eO.on && aO(LO ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !UO && "none" === EO && eO.on && aO("codeEditorWorld:clickToFly"), "mouse" === EO && (0, NO.jsxs)(NO.Fragment, {
              children: [(0, NO.jsx)(tM.c, {
                noaAction: "OpenLobbyLeaderboard"
              }), aO("codeEditorWorld:backToCode")]
            })]
          }), WO && (0, NO.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, NO.jsx)("span", {
              children: aO(YO ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, NO.jsx)(xO.f, {
              onClick: EM.i,
              children: aO("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var uT = MO(4987),
      kT = MO(4750),
      aT = MO(42320),
      QT = MO(42324);

    function LT(OO) {
      return "notStarted" === OO.verdict || "failed" === OO.verdict || "notRun" === OO.verdict
    }

    function gT(OO, DO) {
      return "pending" === DO.verdict ? OO("codeEditorConsole:blockRunPending", {
        n: DO.id
      }) : "failed" === DO.verdict ? OO("codeEditorConsole:blockRunFailed", {
        n: DO.id
      }) : "notRun" === DO.verdict ? void 0 === DO.reason ? OO("codeEditorConsole:blockRunNotRun", {
        n: DO.id
      }) : OO("codeEditorConsole:blockRunNotRunBecause", {
        n: DO.id,
        reason: DO.reason
      }) : OO("codeEditorConsole:blockRunRan", {
        n: DO.id
      })
    }

    function zT(OO, DO) {
      return "pending" === DO.verdict ? OO("codeEditorConsole:runPending", {
        n: DO.id
      }) : LT(DO) ? OO("failed" === DO.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: DO.id
      }) : "unchanged" === DO.verdict ? OO("codeEditorConsole:runUnchanged", {
        n: DO.id
      }) : DO.callbacks.length > 0 ? OO("codeEditorConsole:runRunning", {
        n: DO.id,
        callbacks: DO.callbacks.join(", ")
      }) : OO("codeEditorConsole:runRunningNoCallbacks", {
        n: DO.id
      })
    }
    const ET = (0, TO.memo)((function(OO) {
      let {
        entry: DO,
        goToLine: MO
      } = OO;
      const {
        t: SO
      } = (0, KO.E)(), [HO, IO] = (0, TO.useState)(!1), uO = (0, wD.n)(DO.kind), {
        location: kO
      } = DO;
      return (0, NO.jsxs)("div", {
        className: ZO()("ConsoleRow", {
          ConsoleRowError: uO,
          ConsoleRowNotice: "notice" === DO.kind,
          ConsoleRowResult: "result" === DO.kind
        }),
        children: [(0, NO.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== DO.callback && (0, NO.jsx)("span", {
            className: "ConsoleRowCallback",
            children: DO.callback
          }), (0, NO.jsx)("span", {
            className: "ConsoleRowText",
            children: uO ? (0, aT.c)(DO.text, void 0, void 0 === DO.callback).text : DO.text
          }), DO.count > 1 && (0, NO.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": SO("codeEditorConsole:repeats", {
              count: DO.count
            }),
            children: ["\xd7", DO.count]
          }), kO && (0, NO.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": DO.codeBlock ? SO("codeEditorConsole:goToBlockLine", {
              line: kO.line
            }) : SO("codeEditorConsole:goToLine", {
              path: kO.path,
              line: kO.line
            }),
            onClick: () => {
              MO(kO)
            },
            children: DO.codeBlock ? SO("codeEditorConsole:blockLine", {
              line: kO.line
            }) : `${kO.path}:${kO.line}`
          }), uO && (0, NO.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": HO,
            onClick: () => {
              IO(!HO)
            },
            children: SO(HO ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), HO && (0, NO.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: DO.text
        })]
      })
    }));

    function PT(OO) {
      var DO;
      let {
        state: MO,
        filter: SO,
        codeBlock: HO,
        goToLine: IO
      } = OO;
      const {
        t: uO
      } = (0, KO.E)(), kO = (0, TO.useRef)(null), aO = (0, TO.useRef)(!0), QO = (0, TO.useRef)(0);
      (0, TO.useLayoutEffect)((() => {
        const OO = kO.current;
        aO.current && (OO.scrollTop = OO.scrollHeight)
      }), [MO.entries, MO.runs, SO]), (0, TO.useEffect)((() => {
        const OO = kO.current,
          DO = new ResizeObserver((() => {
            aO.current && (OO.scrollTop = OO.scrollHeight)
          }));
        return DO.observe(OO), () => {
          DO.disconnect()
        }
      }), []);
      const LO = new Map;
      for (const TO of MO.entries) {
        if (!(0, QT.d)(TO, SO)) continue;
        const OO = LO.get(TO.runId);
        OO ? OO.push(TO) : LO.set(TO.runId, [TO])
      }
      const gO = OO => (0, NO.jsx)(ET, {
        entry: OO,
        goToLine: IO
      }, OO.id);
      return (0, NO.jsx)("div", {
        className: "ConsoleListView",
        children: (0, NO.jsxs)("div", {
          ref: kO,
          className: "ConsoleList",
          onScroll: OO => {
            const DO = OO.currentTarget,
              MO = DO.scrollTop < QO.current;
            QO.current = DO.scrollTop, aO.current = DO.scrollHeight - DO.scrollTop - DO.clientHeight < 8 || aO.current && !MO
          },
          children: [(null !== (DO = LO.get(0)) && void 0 !== DO ? DO : []).map(gO), MO.runs.map((OO => {
            var DO;
            return (0, NO.jsxs)(TO.Fragment, {
              children: [(0, NO.jsx)("div", {
                className: ZO()("ConsoleRunDivider", {
                  ConsoleRunFailed: LT(OO)
                }),
                children: HO ? gT(uO, OO) : zT(uO, OO)
              }), (null !== (DO = LO.get(OO.id)) && void 0 !== DO ? DO : []).map(gO)]
            }, OO.id)
          }))]
        })
      })
    }

    function xT(OO) {
      let {
        store: DO,
        codeBlock: MO,
        run: SO,
        goToLine: HO
      } = OO;
      const {
        t: IO
      } = (0, KO.E)(), uO = (0, kT.b)(DO), [kO, aO] = (0, TO.useState)("all"), QO = 0 === uO.entries.length && 0 === uO.runs.length;
      return (0, NO.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, NO.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, NO.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: IO("codeEditorConsole:title")
          }), SO && (0, NO.jsx)(yM.d, {
            tooltipInner: IO(MO ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, NO.jsxs)(xO.m, {
              className: "CodeEditorConsoleButton",
              onClick: SO,
              children: [(0, NO.jsx)(iO.b, {
                name: "play"
              }), IO("codeEditorConsole:run")]
            })
          }), (0, NO.jsx)(yM.d, {
            tooltipInner: IO("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, NO.jsx)(xO.f, {
              className: "CodeEditorConsoleButton",
              ariaLabel: IO("codeEditorConsole:clear"),
              onClick: () => {
                DO.clear()
              },
              children: (0, NO.jsx)(iO.b, {
                name: "trash-can"
              })
            })
          })]
        }), (0, NO.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, NO.jsx)(uT.c, {
            options: [{
              value: "all",
              label: IO("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: IO("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: IO("codeEditorConsole:filterLogs")
            }],
            value: kO,
            onChange: aO,
            ariaLabel: IO("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), QO && (0, NO.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: IO(SO ? MO ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !QO && (0, NO.jsx)(PT, {
          state: uO,
          filter: kO,
          codeBlock: MO,
          goToLine: HO
        })]
      })
    }
    var XT = MO(42326);

    function pT(OO) {
      let {
        store: DO,
        codeBlock: MO,
        run: SO,
        goToLine: HO
      } = OO;
      const [IO, uO] = (0, AD.t)(AD.j), kO = null !== DO && IO, aO = (0, TO.useCallback)((() => {
        uO(!0), oD("console")
      }), [uO]), QO = (0, TO.useCallback)((() => {
        uO(!1)
      }), [uO]), LO = (0, TO.useCallback)((() => {
        IO ? QO() : aO()
      }), [IO, QO, aO]);
      (0, TO.useEffect)((() => {
        if (null !== DO) return function(OO, DO, MO) {
          var TO, SO;
          if (!DO) {
            let OO = 0;
            return XT.f.subscribeErrors((DO => {
              let {
                mine: TO,
                runId: SO
              } = DO;
              TO && SO !== OO && !(0, yD.c)() && (OO = SO, MO())
            }))
          }
          let HO = null !== (TO = null === (SO = OO.getState().runs.at(-1)) || void 0 === SO ? void 0 : SO.id) && void 0 !== TO ? TO : 0;
          return OO.subscribe((() => {
            const DO = OO.getState().runs.at(-1);
            "failed" !== (null === DO || void 0 === DO ? void 0 : DO.verdict) || DO.id === HO || (0, yD.c)() || (HO = DO.id, MO())
          }))
        }(DO, MO, aO)
      }), [DO, MO, aO]);
      const gO = (0, TO.useCallback)((OO => {
        let {
          path: DO,
          line: MO,
          column: TO
        } = OO;
        HO(DO, MO, void 0 === TO ? void 0 : TO - 1)
      }), [HO]);
      return {
        shown: kO,
        toggle: LO,
        close: QO,
        render: () => DO && (0, NO.jsx)(xT, {
          store: DO,
          codeBlock: MO,
          run: SO,
          goToLine: gO
        })
      }
    }
    var wT = MO(5498),
      CT = MO(3372),
      ZT = MO(42350),
      KT = MO(42334),
      UT = MO(42343);

    function sT(OO) {
      return OO.join(",")
    }
    const AT = {
      entries: [],
      runs: [],
      activity: null
    };
    class RT {
      constructor() {
        this.state = AT, this.nextRunId = 1, this.merger = new KT.e, this.listeners = new Set, this.getState = () => this.state, this.subscribe = OO => (this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const OO = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((DO => DO === OO || (0, QT.f)(DO)))
          })
        }
      }
      startRun(OO) {
        this.merger.forgetRepeats();
        const DO = {
            id: this.nextRunId++,
            startedAt: OO,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          MO = [...this.state.runs, DO],
          TO = MO.length > 50 ? MO[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === TO ? MO : MO.slice(1),
          entries: null === TO ? this.state.entries : this.state.entries.filter((OO => OO.runId > TO))
        }), DO
      }
      settle(OO, DO) {
        const MO = this.state.runs.find((DO => {
          let {
            id: MO
          } = DO;
          return MO === OO
        }));
        MO && (0, QT.f)(MO) && this.setState({
          ...this.state,
          runs: this.state.runs.map((OO => OO === MO ? {
            ...OO,
            ...DO
          } : OO))
        })
      }
      addLine(OO, DO, MO) {
        var TO, SO, HO;
        const IO = null === (TO = DO.codeBlock) || void 0 === TO ? void 0 : TO.line,
          uO = void 0 === IO ? DO : {
            ...DO,
            location: {
              path: ZT.c,
              line: IO
            }
          },
          kO = null !== (SO = null === (HO = this.state.runs.at(-1)) || void 0 === HO ? void 0 : HO.id) && void 0 !== SO ? SO : 0,
          {
            entries: aO,
            runs: QO
          } = this.merger.add(this.state.entries, this.state.runs, uO, OO, kO, MO);
        this.setState({
          ...this.state,
          entries: aO,
          runs: QO
        })
      }
      setState(OO) {
        this.state = OO;
        for (const DO of this.listeners) DO()
      }
    }
    const jT = new class {
      constructor(OO) {
        this.deps = OO, this.blocks = new Map, this.leaveArmed = !1, OO.source.subscribeChat((OO => {
          this.addLine(OO)
        })), OO.source.subscribeRuns((OO => {
          this.settleRun(OO)
        }))
      }
      forBlock(OO) {
        return this.blockAt(OO)
      }
      startRun(OO) {
        const DO = this.blockAt(OO),
          MO = DO.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          DO.settle(MO.id, {
            verdict: "notRun"
          })
        }), XT.e), MO.id
      }
      blockAt(OO) {
        this.armLeave();
        const DO = sT(OO);
        let MO = this.blocks.get(DO);
        return MO || (MO = new RT, this.blocks.set(DO, MO)), MO
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(OO) {
        var DO;
        null === (DO = this.blocks.get(sT(OO.pos))) || void 0 === DO || DO.settle(OO.runId, {
          verdict: OO.verdict,
          ..."notRun" === OO.verdict && null !== OO.reason ? {
            reason: OO.reason
          } : {}
        })
      }
      addLine(OO) {
        let {
          content: DO,
          worldCodeOutput: MO
        } = OO;
        var TO;
        null !== MO && void 0 !== MO && MO.codeBlock && (null === (TO = this.blocks.get(sT(MO.codeBlock.pos))) || void 0 === TO || TO.addLine((0, wT.c)(DO), MO, this.deps.now()))
      }
    }({
      source: new UT.e,
      onNextLeave: CT.c,
      now: Date.now,
      setTimeout: (OO, DO) => {
        window.setTimeout(OO, DO)
      }
    });

    function eT(OO) {
      let {
        qL: DO,
        setWorld: MO,
        toggleWorld: TO,
        aiShown: SO,
        closeAi: HO
      } = OO;
      const {
        t: IO
      } = (0, KO.E)(), uO = SO ? "ai" : "hidden" !== DO ? "world" : "code", kO = [{
        value: "code",
        label: IO("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: IO("codeEditorWorld:title")
      }];
      SO && kO.push({
        value: "ai",
        label: IO("codeEditorWorld:aiPane")
      });
      return (0, NO.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, NO.jsx)(uT.c, {
          options: kO,
          value: uO,
          onChange: OO => {
            "world" !== OO ? (SO && HO(), MO("hidden")) : "hidden" === DO ? TO() : HO()
          },
          ariaLabel: IO("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var yT = MO(1579),
      iT = MO(2872);

    function YT(OO) {
      let {
        forceOpen: DO,
        children: MO
      } = OO;
      const {
        t: SO
      } = (0, KO.E)(), [HO, IO] = (0, TO.useState)(!1), uO = HO || DO, kO = (0, TO.useRef)(null), aO = (0, TO.useRef)(null), QO = (0, TO.useCallback)((() => {
        IO(!1)
      }), []);
      return (0, iT.e)(kO, QO), xM(HO, QO), (0, yT.r)("popup", aO, QO, uO), (0, NO.jsxs)("div", {
        ref: kO,
        className: "CodeEditorWindowsMenu",
        children: [(0, NO.jsx)(yM.d, {
          tooltipInner: SO("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: uO,
          children: (0, NO.jsxs)(xO.A, {
            className: "CodeEditorButton",
            ariaExpanded: uO,
            onClick: () => {
              IO(!HO)
            },
            children: [SO("codeEditorPanels:windows"), (0, NO.jsx)(iO.b, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), uO && (0, NO.jsx)(zO.b, {
          level: 3,
          surface: "raised",
          ref: aO,
          className: "CodeEditorWindowsList",
          children: MO
        })]
      })
    }
    const WT = (0, TO.forwardRef)((function(OO, DO) {
      let {
        id: MO,
        shown: TO,
        toggle: SO,
        className: HO
      } = OO;
      const {
        t: IO
      } = (0, KO.E)();
      return (0, NO.jsxs)("label", {
        ref: DO,
        className: ZO()("CodeEditorWindowEntry", HO),
        "data-pad-focusable": !0,
        children: [(0, NO.jsx)(iO.b, {
          name: WD[MO]
        }), (0, NO.jsx)("span", {
          className: "CodeEditorWindowName",
          children: IO(YD[MO])
        }), (0, NO.jsx)(KD.c, {
          checked: TO,
          onChange: SO
        })]
      })
    }));
    var fT = MO(38834),
      NT = MO(6463),
      lT = MO(1357),
      dT = MO(1372),
      qT = MO(38727),
      hT = MO(38719);
    const rT = {
        request: bM.c,
        wanted: () => (0, dT.f)(lT.i.stack())
      },
      cT = {
        request: bM.f,
        wanted: () => null !== lT.i.topDialog()
      };
    var JT = MO(1913),
      BT = MO(2345);

    function mT() {
      return (0, JT.n)({
        byPlayer: !0
      }), !0
    }

    function FT(OO, DO) {
      const MO = (0, TO.useRef)(DO);
      MO.current = DO, (0, TO.useEffect)((() => {
        if (!OO) return;
        const DO = OO => {
          (0, PM.isTextEntry)(OO.target) && !(0, BT.b)(OO) && (0, pO.t)(OO.code) && (OO.stopPropagation(), OO.preventDefault(), function(OO) {
            const DO = MO => {
              MO.code === OO && ("keyup" === MO.type ? (window.removeEventListener("keydown", DO, !0), window.removeEventListener("keyup", DO, !0)) : MO.repeat && MO.stopPropagation())
            };
            window.addEventListener("keydown", DO, !0), window.addEventListener("keyup", DO, !0)
          }(OO.code), MO.current())
        };
        window.addEventListener("keydown", DO, !0);
        const TO = (0, EM.c)(mT);
        return () => {
          window.removeEventListener("keydown", DO, !0), TO()
        }
      }), [OO])
    }
    var tT = MO(42358),
      oT = MO(1960),
      vT = MO(4228);
    const VT = (0, TO.lazy)((() => Promise.all([MO.e(371), MO.e(368), MO.e(370), MO.e(367), MO.e(123), MO.e(369), MO.e(140), MO.e(167), MO.e(366)]).then((() => MO(55472))))),
      bT = (0, TO.lazy)((() => Promise.all([MO.e(118), MO.e(120), MO.e(121), MO.e(119), MO.e(373)]).then((() => MO(55642))))),
      GT = (0, TO.lazy)((() => Promise.all([MO.e(371), MO.e(370), MO.e(123), MO.e(120), MO.e(121), MO.e(119), MO.e(369), MO.e(140), MO.e(131)]).then((() => MO(55650)))));

    function nT(OO) {
      return uO.gameBridge.query("worldCodeAiChunk", OO)
    }

    function OS() {
      return uO.gameBridge.query("worldCodeAiGameState", null)
    }

    function DS(OO) {
      const {
        gsUrl: DO,
        gameNameWithVariation: MO,
        lobbyName: TO
      } = kD();
      return (0, gO.postJsonWithMetricsCookiesAndJsonResponse)(`${DO}/code/get-lobby-code`, LO.ad["get-lobby-code"].toBuffer({
        gameNameWithVariation: MO,
        lobbyName: TO,
        path: OO
      }), {
        retries: 1
      })
    }

    function MS(OO) {
      void 0 !== OO && (0, oT.reportAnalyticsClick)({
        id: "code_editor.open",
        value: OO
      })
    }
    let TS = !1;
    const SS = [],
      HS = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      IS = (0, TO.memo)((function(OO) {
        var DO, MO, CO, fO;
        let {
          show: hO,
          onOpen: cO,
          onClose: JO,
          isLobbyCode: FO
        } = OO;
        const tO = (0, TO.useRef)(""),
          [oO, vO] = (0, TO.useState)(null),
          VO = (0, TO.useRef)(FO),
          [OD, DD] = (0, TO.useState)({
            message: null,
            type: null
          }),
          [MD, TD] = (0, TO.useState)(""),
          SD = OD.message ? OD : {
            message: MD,
            type: "warning"
          },
          [HD, uD] = (0, TO.useState)(!0),
          [QD, LD] = (0, AD.t)(AD.n),
          [gD, zD] = (0, AD.t)(AD.e),
          [ED, wD] = (0, TO.useState)(!1),
          [CD, ZD] = (0, TO.useState)(!1),
          KD = (0, TO.useRef)(null),
          UD = (0, TO.useRef)(!1);
        (0, TO.useEffect)((() => {
          var OO;
          CD && UD.current && (UD.current = !1, null === (OO = KD.current) || void 0 === OO || OO.focus())
        }), [CD]);
        const sD = (0, fT.d)(),
          RD = (0, TO.useRef)(null),
          jD = (0, TO.useRef)(null);
        (0, TO.useEffect)((() => {
          hO && (RD.current = null)
        }), [hO]);
        const {
          worldPanelHud: eD
        } = (0, FM.n)(["worldPanelHud"]), YD = (0, lT.n)(), WD = OO => {
          !hO || "xL" === OO && FO || (RD.current = OO, kM.current = !0)
        };
        (0, HO.f)("OpenReportMenu", (() => {
          WD("xL")
        })), (0, HO.f)("OpenStoreFromCodeEditor", (() => {
          WD("store")
        })), (0, TO.useEffect)((() => {
          const OO = RD.current,
            DO = (0, dT.p)(YD);
          null === OO || "xL" === OO && ("makeReport" === DO || "makeDiscordReport" === DO) || "store" === OO && YD.some((OO => "page" === OO.kind)) || (RD.current = null, YD.every((OO => "pause" === OO.kind)) ? FO ? (jD.current = bM.current, SO.k.kL("EditLobbyCode", {
            pos: oO
          })) : SO.k.kL("EditCodeBlock", {
            pos: oO,
            canChangePos: VO.current
          }) : (0, YM.z)())
        }), [YD, FO, oO]), (0, TO.useEffect)((() => {
          if (hO) return () => {
            jD.current = null
          }
        }), [hO]);
        const [fD, ND] = function() {
          const [OO, DO] = (0, TO.useState)(TS);
          return (0, HO.f)("CodeEditorAiHelperShown", (OO => {
            DO(OO)
          })), [OO, (0, TO.useCallback)((OO => {
            TS = OO, SO.k.kL("CodeEditorAiHelperShown", OO)
          }), [])]
        }(), [lD, dD] = (0, TO.useState)(null), [qD, hD] = (0, TO.useState)([]), [rD, cD] = (0, TO.useState)(0), [JD, BD] = (0, TO.useState)(0), [mD, FD] = (0, TO.useState)(""), tD = (0, TO.useRef)(null), [vD, VD] = (0, TO.useState)(FO ? tT.g : null), bD = FO || null !== oO, GD = (0, PO.i)("canEditCode"), nD = (0, PO.i)("canUseDevCreativeItems"), OM = (0, iM.j)("welcome"), DM = (0, iM.j)("docsOverview"), MM = DM ? "docsOverview" : "welcome", TM = null !== DM && void 0 !== DM ? DM : OM, SM = !!GD && ("docsButton" === TM || "hideDocsButton" === TM), HM = (0, iM.j)("aiHelperOverview"), IM = HM ? "aiHelperOverview" : "welcome", uM = null !== HM && void 0 !== HM ? HM : OM, kM = (0, TO.useRef)(!1), aM = (0, TO.useRef)(!1), QM = (0, TO.useRef)(null), [LM, gM] = (0, TO.useState)(""), [zM, PM] = (0, TO.useState)(!1), [xM, XM] = (0, TO.useState)(null), pM = (0, QO.i)("connectedGame"), wM = FO && GD && "classic" === pM.gameNameWithVariation && !(0, UO.H)(pM.lobbyName), [CM, UM] = (0, TO.useState)(null), [sM, AM] = (0, TO.useState)({
          [sO.d]: ""
        }), [RM, jM] = (0, TO.useState)(void 0), fM = `${pM.gameNameWithVariation}/${pM.lobbyName}`;
        (0, TO.useEffect)((() => {
          jM(void 0)
        }), [fM]);
        const [NM, lM] = (0, TO.useState)({
          assets: {},
          revision: 0
        }), dM = (0, TO.useRef)(NM), hM = (0, TO.useCallback)((OO => {
          var DO;
          OO.revision < dM.current.revision || (dM.current = OO, lM(OO), TD(OO.startupError ? `Schematics could not load: ${OO.startupError}` : ""), null === (DO = QT.current) || void 0 === DO || DO.onLobbyFilesChanged({
            ...MT.current,
            ...(0, rO.l)(OO.assets)
          }))
        }), []), [rM, cM] = (0, TO.useState)(sO.d), [JM, BM] = (0, TO.useState)(null), [tM, oM] = (0, TO.useState)(null), vM = (0, TO.useRef)(!1), VM = (0, TO.useRef)(null), bM = (0, TO.useRef)(rM);
        bM.current = rM;
        const GM = (0, TO.useRef)(JM);
        GM.current = JM;
        const nM = JM ? null : xM,
          OT = nM && !nM.engineLocked ? nM.worldCodeEngine : null,
          DT = (0, TO.useRef)(tM);
        DT.current = tM;
        const MT = (0, TO.useRef)(sM);
        MT.current = sM;
        const TT = (0, TO.useRef)(null),
          ST = (0, TO.useRef)(null),
          [HT, uT] = (0, TO.useState)(!1),
          kT = (0, GO.s)(),
          aT = (0, TO.useRef)([]),
          QT = (0, TO.useRef)(null),
          LT = (0, TO.useRef)(null),
          gT = (0, TO.useRef)(null);

        function zT(OO) {
          DD(OO), clearTimeout(QM.current), QM.current = setTimeout((() => {
            DD({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const ET = (0, TO.useCallback)((function() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            vM.current && VM.current && (uO.gameBridge.send("sendCodeCollab", {
              sT: AO.d.Leave,
              AT: (0, AO.z)(VM.current),
              sQ: !!OO || null
            }), vM.current = !1, VM.current = null), UM(null)
          }), []),
          PT = (0, TO.useCallback)((OO => {
            const DO = {
              kind: "lobby",
              path: OO
            };
            VM.current = DO, cM(OO), tO.current = "", uO.gameBridge.send("sendCodeCollab", {
              sT: AO.d.Join,
              AT: (0, AO.z)(DO)
            }), vM.current = !0
          }), []),
          xT = (0, TO.useCallback)((OO => {
            var DO;
            const MO = null === (DO = LT.current) || void 0 === DO ? void 0 : DO.collabState;
            return MO && "lobby" === MO.docKey.kind && MO.docKey.path === OO && bM.current === OO ? Promise.resolve({
              doc: MO.doc,
              version: MO.version,
              clientID: MO.clientID,
              docKey: MO.docKey,
              httpConfig: MO.httpConfig
            }) : new Promise(((DO, MO) => {
              const TO = setTimeout((() => {
                  aT.current = aT.current.filter((OO => OO !== SO)), MO(new Error(`Timed out joining ${OO}`))
                }), 15e3),
                SO = MO => {
                  "lobby" === MO.docKey.kind && MO.docKey.path === OO && (clearTimeout(TO), aT.current = aT.current.filter((OO => OO !== SO)), DO(MO))
                };
              aT.current.push(SO), bM.current !== OO ? (ET(!0), PT(OO)) : vM.current || PT(OO)
            }))
          }), [PT, ET]),
          wT = (0, TO.useCallback)((async function(OO, DO) {
            let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const TO = Date.now();
            let SO = OO in MT.current;
            for (; SO !== DO;) {
              if (Date.now() - TO > MO) throw new Error(`Timed out waiting for lobby path ${OO} present=${DO}`);
              await (0, nO.G)(50), SO = OO in MT.current
            }
          }), []),
          CT = (0, TO.useCallback)((OO => {
            const DO = MT.current,
              MO = sO.d in DO && sO.h in DO;
            if (!(0, RO.i)(OO) || MO) {
              if (bM.current === OO) {
                var TO;
                const SO = MO && (0, RO.i)(OO) ? OO === sO.d ? sO.h : sO.d : null !== (TO = (0, RO.d)(DO)) && void 0 !== TO ? TO : sO.d;
                ST.current = {
                  fromPath: OO,
                  toPath: SO
                }, cM(SO)
              }
              uO.gameBridge.send("sendCodeCollab", {
                sT: AO.d.DeleteFile,
                AT: (0, AO.z)({
                  kind: "lobby",
                  path: bM.current
                }),
                AQ: OO
              })
            }
          }), []),
          KT = (0, TO.useCallback)((OO => {
            jD.current = null, BM(null), oM(null), !FO || OO === bM.current && vM.current || (ET(!0), PT(OO))
          }), [FO, ET, PT]),
          UT = (0, TO.useCallback)(((OO, DO) => {
            const MO = qO.e[OO],
              TO = MO && DO in MO.files ? DO : "index.ts";
            if (OO !== GM.current || TO !== DT.current) {
              var SO;
              if (OO !== GM.current) null === (SO = QT.current) || void 0 === SO || SO.stopContinuousSync(), ET(!0);
              BM(OO), oM(TO)
            }
          }), [ET]),
          sT = (0, TO.useCallback)((OO => {
            var DO;
            const MO = bM.current,
              TO = MT.current[MO],
              SO = vM.current && !GM.current && MO in OO && void 0 !== TO ? {
                ...OO,
                [MO]: TO
              } : OO;
            AM(SO);
            const HO = TT.current;
            if (HO && HO in OO) TT.current = null, HO !== bM.current && KT(HO);
            else if (!(bM.current in OO) && vM.current && !GM.current) {
              var IO;
              KT(null !== (IO = (0, RO.d)(OO)) && void 0 !== IO ? IO : sO.d)
            }
            null === (DO = QT.current) || void 0 === DO || DO.onLobbyFilesChanged({
              ...SO,
              ...(0, rO.l)(dM.current.assets)
            })
          }), [KT]),
          AT = (0, TO.useCallback)((() => DS(bM.current).then((async OO => {
            if (!vM.current || !OO.files) return null;
            sT(OO.files);
            const DO = await aD({
              action: "state"
            });
            return hM(DO), {
              ...OO.files,
              ...(0, rO.l)(DO.assets)
            }
          })).catch((OO => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", OO), zT({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [sT, hM]),
          RT = () => {
            JO()
          },
          yT = hO && (0, vT.i)(YD);
        FT(yT, RT), (0, TO.useEffect)((() => {
          if (TD(""), !hO || !FO) return;
          let OO = !1;
          return dM.current = {
            assets: {},
            revision: 0
          }, lM(dM.current), aD({
            action: "state"
          }).then((DO => {
            OO || hM(DO)
          })).catch((DO => {
            console.error("Could not load project schematics", DO), OO || TD("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            OO = !0
          }
        }), [hO, FO, hM]);
        const iT = (0, TO.useCallback)((function() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            VM.current && ("lobby" === VM.current.kind && XT.f.startRun(), uO.gameBridge.send("sendCodeCollab", {
              sT: AO.d.Submit,
              AT: (0, AO.z)(VM.current),
              ...OO ? {
                yT: "keepOpen"
              } : {}
            }))
          }), []),
          JT = function() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === OM && ((0, YM.e)("exportButton"), kM.current = !0), (0, kO.l)(OO), aM.current = !0, RT()
          },
          BT = (0, TO.useCallback)((() => {
            if (!VM.current || "lobby" !== VM.current.kind) return;
            const OO = LM.trim();
            (0, jO.x)(OO) ? (uO.gameBridge.send("sendCodeCollab", {
              sT: AO.d.ReloadAsVariation,
              AT: (0, AO.z)(VM.current),
              yT: OO
            }), PM(!1)) : zT({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [LM]),
          oT = (0, TO.useCallback)((OO => {
            uO.gameBridge.send("sendCodeCollab", {
              sT: AO.d.SetEngine,
              AT: (0, AO.z)({
                kind: "lobby",
                path: bM.current
              }),
              yT: OO
            })
          }), []),
          IS = (0, TO.useCallback)((OO => {
            if (!GM.current && GD && (VO.current || FO)) {
              if (FO) {
                var DO;
                const MO = (0, RO.o)(MT.current, bM.current),
                  TO = (0, eO.o)(OO, MO);
                return tO.current = TO, AM((OO => ({
                  ...OO,
                  [bM.current]: TO
                }))), void(null === (DO = QT.current) || void 0 === DO || DO.onDocTextChanged(bM.current, TO))
              }
              tO.current = OO, FD(OO)
            }
          }), [GD, FO]);
        (0, HO.f)("EditLobbyCode", (OO => {
          var DO;
          let {
            pos: MO,
            source: TO
          } = OO;
          XO.featureFlags.canSeePlayerWrittenText && FO && (ET(), vO(MO), tO.current = "", AM({
            [sO.d]: ""
          }), XM(null), cM(sO.d), BM(null), oM(null), TT.current = null, ST.current = null, null === (DO = QT.current) || void 0 === DO || DO.stopContinuousSync(), (0, dT.i)(lT.i.stack(), IO.s.WORLD_CODE) || cO(), MS(TO), PT(sO.d))
        })), (0, HO.f)("EditCodeBlock", (OO => {
          let {
            pos: DO,
            canChangePos: MO,
            source: TO
          } = OO;
          if (XO.featureFlags.canSeePlayerWrittenText && !FO)
            if (ET(), null !== DO && (DO = [...DO]), vO(DO), VO.current = MO, null !== DO) {
              var SO;
              tO.current = "", FD(""), cO(), "codeEditor" === (null === (SO = lT.i.topDialog()) || void 0 === SO ? void 0 : SO.menu) && MS(TO);
              const OO = {
                  kind: "codeBlock",
                  pos: DO
                },
                HO = (0, AO.z)(OO);
              tD.current !== HO && (tD.current = HO, hD([]), BD(rD)), VD((0, tT.c)(HO, [DO[0], DO[1], DO[2]], !!MO)), VM.current = OO, uO.gameBridge.send("sendCodeCollab", {
                sT: AO.d.Join,
                AT: (0, AO.z)(OO)
              }), vM.current = !0
            } else hO && JO()
        })), (0, HO.f)("codeCollabRejoin", (OO => {
          const DO = VM.current ? (0, AO.z)(VM.current) : null;
          DO && OO.docKey === DO && (tO.current = OO.doc, FO || FD(OO.doc), UM((DO => DO ? {
            ...DO,
            doc: OO.doc,
            version: OO.version,
            clientID: (0, dO.d)()
          } : DO)))
        })), (0, HO.f)("codeCollab", (OO => {
          var DO;
          const MO = VM.current ? (0, AO.z)(VM.current) : null;
          if (OO.type === AO.h.LobbyFilesChanged && FO) {
            if ("string" !== typeof OO.files) return void AT();
            try {
              sT(JSON.parse(OO.files))
            } catch (kO) {
              console.error("[CodeCollab] Failed to parse lobby files", kO), AT()
            }
            return
          }
          if (OO.type === AO.h.EngineSettings && FO) return void XM(xD(OO.engineSettings));
          const TO = OO.type === AO.h.Joined ? (0, AO.l)(OO.docKey) : null,
            HO = FO && "lobby" === (null === (DO = VM.current) || void 0 === DO ? void 0 : DO.kind) && (0, RO.i)(VM.current.path) && "lobby" === (null === TO || void 0 === TO ? void 0 : TO.kind) && (0, RO.i)(TO.path);
          if (!MO || OO.docKey === MO || HO)
            if (OO.type !== AO.h.ForceClose) {
              if (hO)
                if (OO.type === AO.h.Joined) {
                  var IO;
                  const aO = JSON.parse(OO.peers),
                    QO = OO.existingCursors ? JSON.parse(OO.existingCursors) : [],
                    zO = (0, dO.d)(),
                    EO = kD(),
                    {
                      gsUrl: PO,
                      gameNameWithVariation: xO,
                      lobbyName: XO
                    } = EO,
                    pO = null !== (IO = (0, AO.l)(OO.docKey)) && void 0 !== IO ? IO : VM.current;
                  pO && (VM.current = pO, "lobby" === pO.kind && (cM(pO.path), bM.current = pO.path));
                  const wO = pO || (FO ? {
                    kind: "lobby",
                    path: bM.current
                  } : {
                    kind: "codeBlock",
                    pos: oO
                  });

                  function CO(DO) {
                    var MO, TO;
                    if (DO.schematicId && jM(DO.schematicId), !vM.current) return;
                    const SO = null !== (MO = DO.code) && void 0 !== MO ? MO : "",
                      HO = null !== (TO = DO.collabVersion) && void 0 !== TO ? TO : 0;
                    tO.current = SO, FO || FD(SO), FO && DO.files ? AM(DO.files) : FO && AM((OO => ({
                      ...OO,
                      [bM.current]: SO
                    })));
                    const IO = {
                      doc: SO,
                      version: HO,
                      clientID: zO,
                      docKey: wO,
                      peers: aO,
                      editorCount: OO.editorCount,
                      existingCursors: QO,
                      httpConfig: EO
                    };
                    if (UM(IO), "lobby" === wO.kind) {
                      var uO;
                      const OO = {
                        doc: SO,
                        version: HO,
                        clientID: zO,
                        docKey: wO,
                        httpConfig: EO
                      };
                      for (const DO of [...aT.current]) DO(OO);
                      null === (uO = QT.current) || void 0 === uO || uO.startWhenReady()
                    }
                    DO.canSeeCode ? (clearTimeout(QM.current), DD({
                      message: null,
                      type: null
                    })) : function(OO) {
                      clearTimeout(QM.current), DD(OO)
                    }(HS);
                    const kO = jD.current;
                    jD.current = null, FO && kO && DO.files && kO in DO.files && kO !== bM.current && KT(kO)
                  }
                  FO ? DS(bM.current).then(CO).catch((OO => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", OO), ET()
                  })) : (0, gO.postJsonWithMetricsCookiesAndJsonResponse)(`${PO}/code/get-code-block`, LO.ad["get-code-block"].toBuffer({
                    gameNameWithVariation: xO,
                    lobbyName: XO,
                    pos: oO
                  }), {
                    retries: 1
                  }).then(CO).catch((OO => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", OO), ET()
                  }))
                } else if (OO.type === AO.h.Presence) {
                if (!MO) return;
                const ZO = JSON.parse(OO.peers);
                UM((DO => DO ? {
                  ...DO,
                  peers: ZO,
                  editorCount: OO.editorCount
                } : DO))
              }
            } else {
              var uO;
              if (!MO) return;
              hO && FO && "keptOpen" === OO.updates && SO.k.kL("CodeEditorKeepEdits");
              const KO = VM.current;
              vM.current = !1, VM.current = null, UM(null);
              if (!FO || "close" === OO.updates) return (0, NT.k)(), void(hO && JO());
              if (!hO) return;
              const UO = MT.current,
                jO = ST.current;
              ST.current = null;
              const eO = "lobby" === (null === KO || void 0 === KO ? void 0 : KO.kind) && KO.path === (null === jO || void 0 === jO ? void 0 : jO.fromPath),
                yO = jO && (eO || jO.toPath in UO || (0, RO.i)(jO.toPath)) ? jO.toPath : bM.current in UO ? bM.current : null !== (uO = (0, RO.d)(UO)) && void 0 !== uO ? uO : sO.d;
              PT(yO)
            }
        })), (0, HO.f)("WorldLinkedSchematic", (OO => {
          jM(OO)
        })), (0, HO.f)("refetchCode", (() => {
          XO.featureFlags.canSeePlayerWrittenText && hO && vM.current && (GD || (ET(), FO ? SO.k.kL("EditLobbyCode", {
            pos: oO
          }) : SO.k.kL("EditCodeBlock", {
            pos: oO,
            canChangePos: VO.current
          })))
        }));
        const uS = (0, TO.useCallback)((() => {
            hO && (wD(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [hO]),
          kS = (0, TO.useCallback)((() => {
            wD(!1)
          }), []);
        (0, TO.useEffect)((() => {
          hO && GD && ("docsButton" === TM && ED ? (0, YM.e)("docsButton") : TM && YM.g.includes(TM) && !ED && (wD(!0), ND(!1)))
        }), [hO, GD, TM, ED, ND]);
        const aS = (0, TO.useCallback)((() => {
          ND(!1)
        }), [ND]);
        (0, TO.useEffect)((() => {
          hO && GD && bD && ("aiHelperButton" === uM && fD ? (0, YM.e)("aiHelperButton") : uM && YM.c.includes(uM) && !fD && (ND(!0), wD(!1)))
        }), [hO, GD, bD, uM, fD, ND]), (0, TO.useEffect)((() => {
          if (!yT || !GD) return;
          const OO = FO ? "worldCode" : "codeBlock";
          return (0, YM.D)(OO, !0), () => {
            (0, YM.D)(OO, !1)
          }
        }), [yT, GD, FO]), (0, TO.useEffect)((() => {
          if (hO) return () => {
            kM.current ? kM.current = !1 : (0, YM.z)()
          }
        }), [hO]), (0, TO.useEffect)((() => {
          (0, YM.H)("exportButton", !!nD)
        }), [nD]);
        const {
          t: QS
        } = (0, KO.E)(), LS = !fD && rD > JD, gS = LS ? xO.R : xO.A, zS = (0, TO.useCallback)(((OO, DO, MO) => {
          SO.k.kL("CodeEditorGoToLine", {
            path: OO,
            line: DO,
            column: MO
          }), FO && KT(OO)
        }), [FO, KT]), ES = (0, TO.useMemo)((() => FO ? XT.f : oO && jT.forBlock(oO)), [FO, oO]), PS = (0, TO.useCallback)((() => {
          const OO = VM.current;
          "codeBlock" === (null === OO || void 0 === OO ? void 0 : OO.kind) ? SO.k.kL("codeCollabRun", {
            docKey: (0, AO.z)(OO),
            runId: jT.startRun(OO.pos)
          }): iT(!0)
        }), [iT]), xS = !!GD && (FO || !!VO.current), XS = pT({
          store: ES,
          codeBlock: !FO,
          run: xS ? PS : null,
          goToLine: zS
        }), pS = (0, TO.useCallback)((OO => {
          gT.current = OO
        }), []), wS = function(OO, DO) {
          const [MO, SO] = (0, TO.useState)(null);
          return (0, TO.useEffect)((() => {
            if (!DO) return void SO(null);
            let MO = !1;
            return bO(OO).then((OO => {
              MO || SO(OO)
            }), (OO => {
              console.error("[CodeEditor] could not collect the imported plugins", OO), MO || SO(null)
            })), () => {
              MO = !0
            }
          }), [OO, DO]), MO
        }(sM, hO);
        (0, TO.useEffect)((() => {
          wS && JM && !wS.includes(JM) && (BM(null), oM(null), FO && !vM.current && PT(bM.current))
        }), [JM, wS, FO, PT]), LT.current = {
          collabState: CM,
          ensureJoinedPath: xT,
          waitForLobbyPath: wT,
          pullLobbyFiles: AT,
          t: QS,
          canEditCode: !!GD
        }, QT.current || (QT.current = new ID({
          getLobbyFiles: () => ({
            ...MT.current,
            ...(0, rO.l)(dM.current.assets)
          }),
          deleteSchematic: async OO => {
            const DO = await aD({
              action: "remove",
              path: OO,
              expectedRevision: dM.current.revision
            });
            hM(DO)
          },
          getActivePath: () => bM.current,
          getCollabSnapshot: () => {
            var OO;
            if (GM.current) return null;
            const DO = null === (OO = LT.current) || void 0 === OO ? void 0 : OO.collabState;
            return DO ? {
              doc: DO.doc,
              version: DO.version,
              clientID: DO.clientID,
              docKey: DO.docKey,
              httpConfig: DO.httpConfig
            } : null
          },
          replaceActiveDoc: (OO, DO) => {
            var MO, TO;
            return null !== (MO = null === (TO = gT.current) || void 0 === TO ? void 0 : TO.call(gT, OO, DO)) && void 0 !== MO && MO
          },
          ensureJoined: OO => LT.current.ensureJoinedPath(OO),
          createFile: (OO, DO) => {
            !1 !== (null === DO || void 0 === DO ? void 0 : DO.focus) && (TT.current = OO), uO.gameBridge.send("sendCodeCollab", {
              sT: AO.d.CreateFile,
              AT: (0, AO.z)({
                kind: "lobby",
                path: bM.current
              }),
              AQ: OO
            })
          },
          renameFile: (OO, DO) => {
            const MO = (0, AO.z)({
              kind: "lobby",
              path: bM.current
            });
            bM.current === OO && (ST.current = {
              fromPath: OO,
              toPath: DO
            }, cM(DO)), uO.gameBridge.send("sendCodeCollab", {
              sT: AO.d.RenameFile,
              AT: MO,
              AQ: OO,
              RQ: DO
            })
          },
          deleteFile: OO => {
            CT(OO)
          },
          waitForLobbyPath: (OO, DO, MO) => LT.current.waitForLobbyPath(OO, DO, MO),
          pullLobbyFiles: () => LT.current.pullLobbyFiles(),
          setMessage: (OO, DO) => {
            zT({
              message: OO,
              type: DO
            })
          },
          onUnlinked: () => {
            uT(!1)
          },
          t: OO => LT.current.t(OO),
          canEditCode: () => LT.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: OO,
              lobbyName: DO
            } = uO.gameBridge.latest("connectedGame");
            return (0, GO.g)(OO, DO)
          }
        }));
        const CS = (0, TO.useCallback)((async OO => {
            const DO = QT.current;
            if (!DO) return !1;
            try {
              return await DO.writeLobbyFiles(OO)
            } catch (MO) {
              return console.error("World Code AI: couldn't write the change", MO), !1
            }
          }), []),
          ZS = (0, TO.useCallback)((async OO => {
            var DO, MO;
            const TO = null === (DO = OO.find((OO => OO.path === ZT.c))) || void 0 === DO ? void 0 : DO.text,
              SO = VM.current;
            return void 0 !== TO && "codeBlock" === (null === SO || void 0 === SO ? void 0 : SO.kind) && (!(null === (MO = gT.current) || void 0 === MO || !MO.call(gT, (0, AO.z)(SO), TO)) && (tO.current = TO, FD(TO), !0))
          }), []),
          KS = (0, TO.useCallback)((async () => {
            try {
              var OO, DO;
              const MO = await DS(sO.d);
              return !1 === MO.canSeeCode ? null : null !== (OO = MO.files) && void 0 !== OO ? OO : {
                [sO.d]: null !== (DO = MO.code) && void 0 !== DO ? DO : ""
              }
            } catch (MO) {
              return console.error("World Code AI: couldn't read World Code for a code block", MO), null
            }
          }), []),
          US = (0, TO.useMemo)((() => ({
            [ZT.c]: mD
          })), [mD]),
          sS = (0, TO.useCallback)(((OO, DO) => {
            SO.k.kL("CodeEditorGoToLine", {
              path: ZT.c,
              line: DO
            })
          }), []);
        (0, TO.useEffect)((() => {
          fD && hO && BD(rD)
        }), [fD, hO, rD]);
        const AS = (0, TO.useCallback)((() => {
            var OO, DO;
            iT();
            const MO = (0, XO.isTouchscreen)() ? "open World Code again" : `press ${null!==(OO=null===(DO=pO.w.OpenCodeEditor)||void 0===DO?void 0:DO[0])&&void 0!==OO?OO:"F8"}`,
              TO = FO ? `\ud83e\udd16 Try out your change, then ${MO} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            SO.k.kL("chat", {
              content: [{
                str: TO,
                style: {
                  color: yO.H.cyanUiText
                }
              }]
            })
          }), [iT, FO]),
          RS = (0, TO.useCallback)((OO => {
            const DO = oO,
              MO = VO.current;
            FO || !DO || uO.gameBridge.lookup("codeBlockClickable", DO) ? (0, NT.l)(OO, {
              submit: () => {
                iT(), SO.k.kL("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: yO.H.cyanUiText
                    }
                  }]
                }), !FO && DO && setTimeout((() => {
                  uO.gameBridge.send("clickCodeBlock", DO)
                }), 1e3)
              },
              reopen: () => {
                (0, EM.v)() || (FO ? SO.k.kL("EditLobbyCode", {
                  pos: DO
                }) : SO.k.kL("EditCodeBlock", {
                  pos: DO,
                  canChangePos: MO
                }))
              }
            }) : AS()
          }), [iT, FO, oO, AS]),
          jS = (0, TO.useCallback)((() => {
            ND(!1)
          }), [ND]),
          eS = (0, TO.useRef)(RT);
        eS.current = RT;
        const yS = (0, TO.useCallback)((function(OO) {
            let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            SO.k.kL("WorldCodeAiDraft", {
              text: OO,
              send: DO
            }), SO.k.kL("EditLobbyCode", {
              pos: oO
            })
          }), [oO]),
          iS = (0, TO.useCallback)((OO => {
            OO.codeBlock && !FO && eS.current(), OO.codeBlock ? SO.k.kL("EditCodeBlock", {
              pos: [...OO.pos],
              canChangePos: OO.canChangePos
            }) : SO.k.kL("EditLobbyCode", {
              pos: oO
            })
          }), [oO, FO]);
        (0, HO.f)("WorldCodeAiDraft", (OO => {
          FO && (dD(OO), ND(!0))
        }));
        const YS = !!GD && !!TM && YM.g.includes(TM),
          WS = !!GD && !!uM && YM.c.includes(uM);
        (0, TO.useEffect)((() => {
          hO && fD && bD && !YS && wD(!1)
        }), [hO, fD, bD, YS]);
        const fS = (0, TO.useCallback)((() => {
            ND(!1), wD(!1)
          }), [ND]),
          {
            qL: NS,
            setWorld: lS,
            toggleWorld: dS
          } = function(OO) {
            let {
              showAi: DO,
              showDocs: MO,
              showChat: SO,
              showConsole: HO,
              hideOtherRightPanels: IO
            } = OO;
            const [uO, kO] = (0, TO.useState)("hidden"), aO = (0, TO.useRef)(null), QO = (0, TO.useCallback)((() => {
              aO.current = null, kO((OO => "hidden" === OO ? OO : (0, yD.c)() ? "hidden" : "shown"))
            }), []);
            (0, TO.useEffect)((() => {
              (DO || MO) && QO()
            }), [DO, MO, QO]), (0, TO.useEffect)((() => {
              SO && QO()
            }), [SO, QO]), (0, TO.useEffect)((() => {
              HO && QO()
            }), [HO, QO]);
            const LO = "hidden" !== uO && (0, yD.c)();
            (0, TO.useLayoutEffect)((() => {
              if (LO) {
                const OO = document.activeElement;
                OO instanceof HTMLElement && OO.closest(".cm-content") && (aO.current = OO, OO.blur())
              } else {
                var OO;
                null === (OO = aO.current) || void 0 === OO || OO.focus(), aO.current = null
              }
            }), [LO]);
            const gO = (0, TO.useCallback)((() => {
              "hidden" === uO ? (kO("shown"), (0, yD.c)() && IO()) : kO("hidden")
            }), [uO, IO]);
            return {
              qL: uO,
              setWorld: kO,
              toggleWorld: gO
            }
          }({
            showAi: fD,
            showDocs: ED,
            showChat: CD,
            showConsole: XS.shown,
            hideOtherRightPanels: fS
          }),
          qS = (0, TO.useCallback)((() => {
            lS("hidden")
          }), [lS]),
          hS = (0, TO.useCallback)((() => {
            ZD(!1)
          }), []),
          rS = fD && null !== vD && bD,
          cS = (0, TO.useCallback)((() => {
            dD(null)
          }), []),
          [JS, BS] = (0, TO.useState)(null);
        (0, HO.f)("WorldCodeAiSelection", (OO => {
          hO && (BS(OO), ND(!0), wD(!1))
        }));
        const mS = (0, TO.useCallback)((() => {
          BS(null)
        }), []);
        (0, TO.useEffect)((() => XT.f.subscribeErrors((OO => {
          let {
            text: DO
          } = OO;
          (FO || null !== tD.current) && (hD((OO => [...OO, DO].slice(-10))), cD((OO => OO + 1)), (0, NT.i)(DO))
        }))), [FO]), (0, TO.useEffect)((() => {
          if (!hO || !FO || !kT) return;
          let OO = !1;
          return (async (DO, MO) => {
            const TO = await (null === (DO = QT.current) || void 0 === DO ? void 0 : DO.tryRestoreHandle());
            !OO && TO && (uT(!0), null === (MO = QT.current) || void 0 === MO || MO.startWhenReady())
          })(), () => {
            OO = !0
          }
        }), [hO, FO, kT]), (0, TO.useEffect)((() => {
          var OO;
          hO || (null === (OO = QT.current) || void 0 === OO || OO.stopContinuousSync(), ET(!1), aM.current && (aM.current = !1, (0, aO.e)()))
        }), [hO, ET]);
        const FS = (0, TO.useCallback)((async () => {
            if (kT && QT.current) try {
              if (!await QT.current.linkFolder()) return;
              uT(!0), await QT.current.startWhenReady()
            } catch (OO) {
              console.error("[WorldCodeDirectorySync] Link failed", OO), zT({
                message: QS("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [kT, QS]),
          tS = (0, TO.useCallback)((async () => {
            QT.current && await QT.current.unlinkFolder()
          }), []),
          oS = (0, TO.useCallback)((() => {
            kT ? HT ? tS() : FS() : WO.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: BO.c
            })
          }), [kT, HT, FS, tS]),
          vS = {
            chat: CD && sD,
            console: XS.shown,
            worldView: "hidden" !== NS,
            docs: ED,
            ai: rS
          },
          VS = ZM(iD.filter((OO => vS[OO]))),
          bS = OO => VS.includes(OO),
          GS = bS("worldView") && !(FO && null !== (0, dT.y)(YD)),
          nS = OO => vS[OO] && !bS(OO),
          OH = (OO, DO) => () => {
            nS(OO) ? oD(OO) : DO()
          },
          DH = YS && nS("docs") ? "docs" : WS && nS("ai") && "ai";
        (0, TO.useEffect)((() => {
          DH && oD(DH)
        }), [DH]);
        const MH = (0, NO.jsx)(IT, {
            shown: NS,
            inView: GS,
            setShown: lS,
            canInsertCode: !!GD && !JM,
            unlock: FO ? rT : cT
          }),
          TH = (0, NO.jsx)(TO.Suspense, {
            fallback: (0, NO.jsx)("div", {
              className: "DocsPanel",
              children: (0, NO.jsx)(wO.c, {})
            }),
            children: (0, NO.jsx)(bT, {
              popOutDocs: uS,
              hideDocs: kS,
              tutorialEnabled: !!GD
            })
          }),
          SH = rS && (0, NO.jsx)(TO.Suspense, {
            fallback: (0, NO.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, NO.jsx)(wO.c, {})
            }),
            children: (0, NO.jsx)(GT, {
              target: vD,
              chatKey: `${pM.gameNameWithVariation}/${pM.lobbyName}/aiHelper`,
              historyKey: `${pM.gameNameWithVariation}/${pM.lobbyName}/${vD.key}`,
              schematicId: RM,
              files: vD.codeBlock ? US : sM,
              activePath: vD.codeBlock ? ZT.c : rM,
              canEdit: !!GD && (vD.codeBlock ? !!VO.current : !JM),
              isLoaded: null !== CM,
              errors: qD,
              errorCount: rD,
              applyFiles: vD.codeBlock ? ZS : CS,
              submit: AS,
              testRun: RS,
              close: jS,
              goToLine: vD.codeBlock ? sS : zS,
              openWorldCode: vD.codeBlock ? yS : void 0,
              readWorldCode: vD.codeBlock ? KS : void 0,
              viewChunk: nT,
              viewGameState: OS,
              openTarget: GD ? iS : void 0,
              draft: lD,
              onDraftUsed: cS,
              selection: JS,
              onSelectionUsed: mS
            }, vD.key)
          }),
          HH = FO && "hidden" !== NS,
          IH = {
            CodeEditorLight: QD,
            WorldShown: GS,
            WorldTouchControl: "touchControls" === eD
          },
          uH = (0, NO.jsxs)(NO.Fragment, {
            children: [(0, NO.jsx)(yM.d, {
              tooltipInner: QS(nD ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: nD ? void 0 : 0,
              hideTooltip: "exportButton" === OM,
              children: (0, NO.jsx)(iM.i, {
                tutorial: "welcome",
                step: "exportButton",
                text: QS("codeEditor:tutorialExport"),
                enabled: !!GD,
                children: (0, NO.jsx)(xO.m, {
                  className: "CodeEditorButton",
                  disabled: !nD,
                  onClick: () => {
                    JT()
                  },
                  padDestructive: !0,
                  children: QS("codeEditor:exportWorld")
                })
              })
            }), nD && Date.now() < Date.UTC(2027, 0, 1) && (0, NO.jsx)(qM, {
              onExport: JT
            }), (0, NO.jsx)(eT, {
              qL: NS,
              setWorld: lS,
              toggleWorld: dS,
              aiShown: rS,
              closeAi: jS
            })]
          }),
          kH = GD && (0, NO.jsx)(yM.d, {
            tooltipInner: QS("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === OM,
            children: (0, NO.jsx)(iM.i, {
              tutorial: "welcome",
              step: "helpButton",
              text: QS("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, NO.jsx)(xO.f, {
                className: "CodeEditorHelpButton",
                ariaLabel: QS("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, YM.e)("helpButton"), WO.NotificationProvider.showCustomPopup({
                    body: OO => (0, NO.jsx)(WM, {
                      close: OO
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: BO.c
                  })
                },
                children: (0, NO.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, NO.jsx)(iO.b, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          aH = (0, NO.jsxs)(NO.Fragment, {
            children: [(0, NO.jsx)(iM.e, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: QS("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!GD && !FO
            }), (0, NO.jsx)(iM.e, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, NO.jsxs)(NO.Fragment, {
                children: [(0, NO.jsx)("p", {
                  children: QS("codeEditor:tutorialWorldCodeWelcome")
                }), (0, NO.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, NO.jsx)("li", {
                    children: QS("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, NO.jsx)("li", {
                    children: QS("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, NO.jsx)("li", {
                    children: QS("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!GD && FO
            }), (0, NO.jsx)(lO, {
              peers: null !== (DO = null === CM || void 0 === CM ? void 0 : CM.peers) && void 0 !== DO ? DO : []
            }), (0, NO.jsxs)("div", {
              className: ZO()("CodeEditorMainArea", {
                WorldCovers: GS && "expanded" === NS,
                WorldCoversWhenNarrow: GS && "shown" === NS
              }),
              children: [(0, NO.jsxs)(KM, {
                panels: {
                  chat: vS.chat && {
                    content: (0, NO.jsx)(mM, {
                      inputRef: KD
                    }),
                    close: hS
                  },
                  console: vS.console && {
                    content: XS.render(),
                    close: XS.close
                  },
                  worldView: vS.worldView && {
                    content: MH,
                    close: qS
                  },
                  docs: vS.docs && {
                    content: TH,
                    close: YS ? void 0 : kS
                  },
                  ai: vS.ai && {
                    content: SH,
                    close: WS ? void 0 : jS
                  }
                },
                worldExpanded: "expanded" === NS,
                children: [FO && (0, NO.jsx)(mO, {
                  schematics: NM.assets,
                  onManageSchematic: OO => {
                    GD && WO.NotificationProvider.showCustomPopup({
                      body: DO => (0, NO.jsx)(PD, {
                        initialPath: OO,
                        onChanged: hM,
                        onClose: DO
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: BO.c
                    })
                  },
                  files: sM,
                  activePath: rM,
                  canEdit: !!GD,
                  directoryLinked: HT,
                  pluginNames: null !== wS && void 0 !== wS ? wS : SS,
                  activePluginName: JM,
                  activePluginFile: tM,
                  onSelect: KT,
                  onSelectPlugin: UT,
                  onToggleDirectorySync: oS,
                  onCreate: OO => {
                    TT.current = OO, uO.gameBridge.send("sendCodeCollab", {
                      sT: AO.d.CreateFile,
                      AT: (0, AO.z)({
                        kind: "lobby",
                        path: bM.current
                      }),
                      AQ: OO
                    })
                  },
                  onRename: (OO, DO) => {
                    bM.current === OO && (ST.current = {
                      fromPath: OO,
                      toPath: DO
                    }, cM(DO)), uO.gameBridge.send("sendCodeCollab", {
                      sT: AO.d.RenameFile,
                      AT: (0, AO.z)({
                        kind: "lobby",
                        path: bM.current
                      }),
                      AQ: OO,
                      RQ: DO
                    })
                  },
                  onRenameFolder: (OO, DO) => {
                    const [MO] = (0, RO.m)([bM.current], OO, DO);
                    MO && (ST.current = {
                      fromPath: MO[0],
                      toPath: MO[1]
                    }, cM(MO[1])), uO.gameBridge.send("sendCodeCollab", {
                      sT: AO.d.RenameFolder,
                      AT: (0, AO.z)({
                        kind: "lobby",
                        path: bM.current
                      }),
                      AQ: OO,
                      RQ: DO
                    })
                  },
                  onDelete: CT
                }), (0, NO.jsx)(TO.Suspense, {
                  fallback: (0, NO.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, NO.jsx)(wO.c, {})
                  }),
                  children: (0, NO.jsx)(VT, {
                    isLobbyCode: FO,
                    code: CM ? CM.doc : tO.current,
                    files: FO ? sM : void 0,
                    activePath: FO ? rM : void 0,
                    pluginName: JM,
                    pluginFile: tM,
                    pluginSource: JM && tM ? null === (MO = qO.e[JM]) || void 0 === MO ? void 0 : MO.files[tM] : void 0,
                    onChange: IS,
                    canEditCode: GD,
                    setTemporaryMessage: zT,
                    onEscape: mT,
                    showTooltips: HD,
                    lightMode: QD,
                    collabState: CM,
                    setActiveDocReplacer: pS,
                    showAiHints: bD && gD,
                    canAiChangeCode: xS,
                    consoleStore: ES,
                    onRemoteDocChange: OO => {
                      var DO;
                      (tO.current = OO, FO) ? (AM((DO => ({
                        ...DO,
                        [bM.current]: OO
                      }))), null === (DO = QT.current) || void 0 === DO || DO.onDocTextChanged(bM.current, OO)) : FD(OO)
                    }
                  })
                })]
              }), (0, NO.jsx)("div", {
                className: ZO()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !SD.message,
                  CodeEditorMessageSuccess: "success" === SD.type
                }),
                children: SD.message && (0, NO.jsx)(zO.b, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: SD.message
                })
              })]
            }), !FO && GD && VO.current && (0, NO.jsx)(XD, {
              length: mD.length
            }), FO && GD && !JM && (0, NO.jsx)(XD, {
              length: null !== (CO = null === (fO = sM[rM]) || void 0 === fO ? void 0 : fO.length) && void 0 !== CO ? CO : 0,
              worldCodeOtherFilesLength: (0, RO.o)(sM, rM)
            }), (null === nM || void 0 === nM ? void 0 : nM.fallback) && (0, NO.jsx)(pD, {
              fallback: nM.fallback,
              onGoToLine: zS
            }), (0, NO.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, NO.jsx)(yM.d, {
                tooltipInner: QS(QD ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, NO.jsx)(xO.f, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: QS(QD ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    LD(!QD)
                  },
                  children: (0, NO.jsx)(iO.b, {
                    name: QD ? "moon" : "sun-bright"
                  })
                })
              }), (0, NO.jsx)(yM.d, {
                tooltipInner: QS(HH ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, NO.jsx)(xO.m, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    iT(HH), HH && oD("worldView")
                  },
                  padDefaultFocus: !0,
                  children: QS("codeEditor:submitCode")
                })
              }), (0, NO.jsxs)(YT, {
                forceOpen: SM,
                children: [(0, NO.jsx)(iM.i, {
                  tutorial: MM,
                  step: ED ? "hideDocsButton" : "docsButton",
                  text: QS(ED ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!GD,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: ED && "welcome" === MM ? kS : void 0,
                  children: (0, NO.jsx)(WT, {
                    id: "docs",
                    shown: bS("docs"),
                    toggle: OH("docs", (() => {
                      (0, YM.e)(ED ? "hideDocsButton" : "docsButton"), wD(!ED), ND(!1)
                    }))
                  })
                }), sD && (0, NO.jsx)(WT, {
                  id: "chat",
                  shown: bS("chat"),
                  toggle: OH("chat", (() => {
                    UD.current = !CD, ZD(!CD)
                  }))
                }), ES && (0, NO.jsx)(WT, {
                  id: "console",
                  shown: bS("console"),
                  toggle: OH("console", XS.toggle)
                }), (0, NO.jsx)(WT, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: GS,
                  toggle: OH("worldView", dS)
                })]
              }), bD && (0, NO.jsx)(iM.i, {
                tutorial: IM,
                step: fD ? "hideAiHelperButton" : "aiHelperButton",
                text: QS(fD ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === IM ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!GD,
                placement: "top",
                waitForClick: !0,
                onPrevious: fD && "welcome" === IM ? aS : void 0,
                children: (0, NO.jsx)(gS, {
                  className: "CodeEditorButton",
                  onClick: OH("ai", (() => {
                    (0, YM.e)(fD ? "hideAiHelperButton" : "aiHelperButton"), ND(!fD), wD(!1)
                  })),
                  children: fD && !nS("ai") ? "Hide AI Helper" : LS ? "Fix error with AI" : "AI Helper"
                })
              }), (0, NO.jsx)(yM.d, {
                tooltipInner: QS("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, NO.jsx)(xO.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    SO.k.kL("FormatCode")
                  },
                  children: QS("codeEditor:formatCode")
                })
              }), (0, NO.jsx)(yM.d, {
                tooltipInner: QS("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, NO.jsx)(xO.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(tO.current).then((() => {
                      zT({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      zT({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: QS("codeEditor:copyCode")
                })
              }), (0, NO.jsx)(yM.d, {
                tooltipInner: QS(HD ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, NO.jsx)(xO.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    uD(!HD)
                  },
                  children: QS(HD ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !FO && (0, NO.jsx)(yM.d, {
                tooltipInner: QS("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === OM,
                children: (0, NO.jsx)(iM.i, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: QS("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!GD,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, NO.jsx)(xO.A, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === OM && ((0, YM.e)("worldCodeButton"), kM.current = !0), SO.k.kL("EditLobbyCode", {
                        pos: oO
                      })
                    },
                    children: QS("codeEditor:worldCode")
                  })
                })
              }), (FO || OT || bD) && (0, NO.jsx)(yM.d, {
                tooltipInner: QS("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, NO.jsx)(xO.f, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    PM(!0)
                  },
                  children: (0, NO.jsx)(iO.b, {
                    name: "ellipsis"
                  })
                })
              })]
            }), zM && (0, NO.jsx)(YO.b, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                PM(!1)
              },
              body: (0, NO.jsx)(eM, {
                engine: OT,
                onSetEngine: oT,
                aiHints: bD ? {
                  shown: gD,
                  setShown: zD
                } : null,
                isWorldCode: FO,
                variation: wM ? {
                  name: LM,
                  setName: gM,
                  reload: BT
                } : null
              })
            })]
          });
        return FO ? hO && (0, NO.jsxs)(qT.b, {
          className: ZO()("CodeEditorBg", IH),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, NO.jsx)(hT.e, {
            children: (0, NO.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [uH, kH]
            })
          }), aH]
        }) : (0, NO.jsxs)(EO.b, {
          className: ZO()("CodeEditorBg", IH),
          close: RT,
          escDoesExit: !1,
          show: hO,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, NO.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, NO.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, NO.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: uH
            }), (0, NO.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [kH, (0, NO.jsx)(yM.d, {
                tooltipInner: QS("codeEditor:closeTooltip"),
                children: (0, NO.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    RT()
                  },
                  children: (0, NO.jsx)(xO.k, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), aH]
        })
      }))
  },
  42309: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => LO,
      c: () => QO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1940),
      uO = MO(1386);
    const kO = 200,
      aO = 160;

    function QO() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function LO(OO) {
      let {
        side: DO,
        defaultSize: MO,
        covers: SO,
        onClose: QO,
        className: LO,
        children: gO
      } = OO;
      const zO = (0, TO.useRef)(null),
        [EO, PO] = (0, TO.useState)(null),
        [xO, XO] = (0, TO.useState)(MO);
      xO !== MO && (XO(MO), PO(null));
      const pO = (0, TO.useRef)(null),
        wO = "top" === DO || "bottom" === DO,
        CO = OO => wO ? OO.clientY : OO.clientX,
        ZO = () => {
          pO.current = null
        };
      return (0, uO.jsxs)("div", {
        ref: zO,
        className: HO()("ResizableSidePanel", DO && `ResizableSidePanel-${DO}`, LO, {
          Covers: "always" === SO,
          CoversWhenNarrow: "narrow" === SO,
          Dragged: null !== EO
        }),
        style: {
          [wO ? "height" : "width"]: null !== EO && void 0 !== EO ? EO : MO
        },
        children: [gO, DO && (0, uO.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": wO ? "horizontal" : "vertical",
          onPointerDown: OO => {
            if (0 !== OO.button) return;
            OO.preventDefault();
            const DO = zO.current,
              MO = Array.from(DO.parentElement.children).reduce(((OO, MO) => {
                const TO = getComputedStyle(MO);
                if (MO === DO || "0" === TO.flexGrow) return OO;
                const SO = wO ? TO.minHeight : TO.minWidth,
                  HO = parseFloat(SO);
                "auto" === SO || SO.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${SO} isn't a length, so it may be squeezed`);
                const IO = Math.max(aO, HO || 0);
                return OO + Math.max(0, (OO => wO ? OO.clientHeight : OO.clientWidth)(MO) - IO)
              }), 0),
              TO = wO ? DO.offsetHeight : DO.offsetWidth,
              SO = Math.min(kO, TO),
              HO = Math.max(SO, TO + MO);
            pO.current = {
              start: CO(OO),
              startSize: TO,
              minSize: SO,
              maxSize: HO
            }, OO.currentTarget.setPointerCapture(OO.pointerId)
          },
          onPointerMove: OO => {
            const MO = pO.current;
            if (!MO) return;
            const TO = "right" === DO || "bottom" === DO ? MO.start - CO(OO) : CO(OO) - MO.start;
            PO(Math.min(MO.maxSize, Math.max(MO.minSize, MO.startSize + TO)))
          },
          onPointerUp: ZO,
          onPointerCancel: ZO,
          onLostPointerCapture: ZO
        }), QO && (0, uO.jsx)(IO.k, {
          className: "ResizableSidePanelClose",
          onClick: QO
        })]
      })
    }
  },
  42320: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO
    });
    var TO = MO(42234);

    function SO(OO, DO) {
      var MO;
      const TO = HO(OO, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        SO = null === (MO = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(TO)) || void 0 === MO ? void 0 : MO[1],
        IO = SO && void 0 !== DO ? function(OO, DO) {
          const MO = DO.replace(/[$.]/g, "\\$&"),
            TO = new RegExp(`(^|[^\\w$.])${MO}\\s*\\(`),
            SO = OO.split("\n").flatMap(((OO, DO) => TO.test(OO) ? [DO + 1] : []));
          return 1 === SO.length ? SO[0] : void 0
        }(DO, SO) : void 0;
      return IO ? {
        text: HO(OO, !1),
        line: IO
      } : {
        text: TO
      }
    }

    function HO(OO, DO) {
      const MO = OO.replace(TO.l, ""),
        [SO, ...HO] = MO.split("\n"),
        {
          when: IO,
          rest: uO
        } = function(OO) {
          const DO = /^Error in world code init:\s*/.exec(OO);
          if (DO) return {
            when: "when your world started",
            rest: OO.slice(DO[0].length)
          };
          const MO = /^World code (?:error|could not start):\s*/.exec(OO);
          if (MO) return {
            when: "",
            rest: OO.slice(MO[0].length)
          };
          const TO = /^World code (\w+):\s*/.exec(OO);
          return TO ? {
            when: `in ${TO[1]}`,
            rest: OO.slice(TO[0].length)
          } : {
            when: "",
            rest: OO
          }
        }(SO.trim()),
        kO = IO && DO ? ` ${IO}` : "",
        aO = /(?:ApiError:\s*)?(\w+) didn't work/.exec(uO);
      if (aO) {
        var QO, LO, gO, zO, EO;
        const OO = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (QO = null === (LO = HO[0]) || void 0 === LO ? void 0 : LO.trim()) && void 0 !== QO ? QO : ""),
          DO = null === (gO = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (zO = null === (EO = HO[1]) || void 0 === EO ? void 0 : EO.trim()) && void 0 !== zO ? zO : "")) || void 0 === gO ? void 0 : gO[1],
          MO = DO ? function(OO) {
            const DO = OO.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(DO) || !/^[a-z]/i.test(DO) ? DO : `${/^[aeiou]/i.test(DO)?"an":"a"} ${DO}`
          }(DO) : void 0;
        return MO && null !== OO && void 0 !== OO && OO[3] ? `api.${aO[1]} needs ${MO}, but it got ${OO[3]}${kO}.` : OO ? `api.${aO[1]} couldn't use its ${PO=Number(OO[1]),1===PO?"first":2===PO?"second":3===PO?"third":4===PO?"fourth":`#${PO}`} argument${kO}.${MO?` It needs ${MO}.`:""}` : `api.${aO[1]} didn't work${kO}.`
      }
      var PO;
      const xO = /TypeError:\s*(?:(.+?) is )?not a function/.exec(uO);
      if (xO) return xO[1] ? `${xO[1]} isn't a function${kO}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${kO}. Check each name it calls is spelt exactly right.`;
      const XO = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(uO);
      if (XO) return `${XO[1]} isn't defined${kO}. Check the spelling, or create it before using it.`;
      const pO = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(uO);
      if (pO) {
        var wO;
        const OO = null !== (wO = pO[1]) && void 0 !== wO ? wO : pO[3];
        return `Your code tried to read${OO?` .${OO}`:" something"} from ${pO[2]}${kO}: a value it expected wasn't there.`
      }
      const CO = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(uO);
      if (CO) {
        var ZO;
        const OO = null !== (ZO = CO[1]) && void 0 !== ZO ? ZO : CO[3];
        return `Your code tried to set ${OO?`.${OO}`:"something"} on ${CO[2]}${kO}: a value it expected wasn't there.`
      }
      const KO = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(uO);
      if (KO) {
        const [, OO, DO, MO] = KO, {
          thing: TO,
          kind: SO
        } = function(OO, DO) {
          return "string" === OO ? {
            thing: `the text "${DO}"`,
            kind: "text"
          } : "boolean" === OO ? {
            thing: `the value ${DO}`,
            kind: "true or false"
          } : {
            thing: `the number ${DO}`,
            kind: "a number"
          }
        }(DO, MO);
        return `Your code tried to give ${TO} a .${OO}${kO}, but ${SO} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(uO) ? `A function kept calling itself and never stopped${kO}.` : `Your code hit an error${kO}: ${uO.replace(/^\w*Error:\s*/,"")}`
    }
  },
  42276: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO,
      d: () => uO,
      h: () => IO
    });
    var TO = MO(42280),
      SO = MO(42289),
      HO = MO(1386);
    const IO = new TO.b("aiHelperMistralSafetyCheck"),
      uO = new SO.e((() => {
        IO.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: OO
          } = await MO.e(191).then((() => MO(9978)));
          return (0, HO.jsx)(OO, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            IO.set(!1)
          }
        }
      });
    async function kO() {
      return null !== await IO.refresh() ? IO.get() : null === IO.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await uO.ask(), IO.get())
    }
  },
  42289: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    var TO = MO(42251);
    class SO {
      constructor(OO, DO) {
        this.accept = OO, this.popup = DO, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var OO, DO;
          const [{
            NotificationProvider: HO
          }, IO] = await Promise.all([Promise.resolve().then((() => MO(1804))), this.popup.notice()]), uO = HO.showPromptPopup({
            title: this.popup.title,
            subtitle: IO,
            confirmText: this.popup.confirmText,
            cancelText: null !== (OO = null === (DO = this.popup.optOut) || void 0 === DO ? void 0 : DO.cancelText) && void 0 !== OO ? OO : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: TO.c
          });
          this.closePopup = uO.tearDownNotification;
          const kO = await uO.getResult();
          if (!0 === kO) this.accept();
          else if (!1 === kO) {
            var SO;
            null === (SO = this.popup.optOut) || void 0 === SO || SO.decline()
          }
          return !0 === kO
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  42358: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO,
      g: () => TO
    });
    const TO = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function SO(OO, DO, MO) {
      return {
        key: OO,
        label: `Code block at ${DO.join(", ")}`,
        codeBlock: !0,
        pos: DO,
        canChangePos: MO
      }
    }
  },
  42350: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      g: () => HO,
      k: () => IO,
      m: () => SO
    });
    const TO = "code block",
      SO = "World Code/";

    function HO(OO) {
      return OO.trim().toLowerCase().startsWith(SO.toLowerCase())
    }

    function IO(OO) {
      return OO.trim().slice(SO.length).replace(/^\.?\//, "")
    }
  },
  42280: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO,
      f: () => QO
    });
    var TO = MO(63),
      SO = MO(18),
      HO = MO(27);
    let IO = null;
    async function uO() {
      var OO, DO;
      return IO ??= Promise.resolve().then((() => MO(1415))).then((OO => OO.userContextManager)), null !== (OO = null === (DO = (await IO).peekCurrentUserContextOwner()) || void 0 === DO ? void 0 : DO.whamm) && void 0 !== OO ? OO : null
    }
    class kO {
      constructor(OO) {
        this.storageKey = OO, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = OO => (this.listen(), this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        })
      }
      get() {
        var OO, DO;
        return null === this.player ? null : null !== (OO = null !== (DO = this.unsaved.get(this.player)) && void 0 !== DO ? DO : this.readAnswers()[this.player]) && void 0 !== OO ? OO : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const OO = this.accountChanges,
          DO = await uO().catch((OO => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, OO), null)));
        return null !== DO && DO !== this.player && OO === this.accountChanges && (this.player = DO, this.notify()), this.get()
      }
      set(OO) {
        null !== this.player ? (HO.g.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: OO
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, OO), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const OO = HO.g.getItem(this.storageKey);
        return null !== OO && "object" === typeof OO ? OO : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), SO.k.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const OO of this.listeners) OO()
      }
    }

    function aO(OO) {
      return {
        answer: OO.get(),
        hasPlayer: null !== OO.getPlayer()
      }
    }

    function QO(OO) {
      const [DO, MO] = (0, TO.useState)((() => aO(OO)));
      return (0, TO.useEffect)((() => {
        const DO = OO.subscribe((() => {
          MO(aO(OO))
        }));
        return OO.refresh(), DO
      }), [OO]), DO
    }
  },
  42293: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      e: () => aO,
      f: () => QO,
      j: () => EO,
      k: () => LO,
      n: () => kO,
      o: () => gO,
      s: () => zO,
      t: () => PO
    });
    var TO = MO(63),
      SO = MO(27),
      HO = MO(96);
    class IO {
      constructor(OO, DO, MO) {
        let TO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = OO, this.defaultValue = DO, this.parse = MO, this.canChange = TO, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var OO;
          null === this.value && (this.value = null !== (OO = this.parse(SO.g.getItem(this.storageKey))) && void 0 !== OO ? OO : this.defaultValue);
          return this.value
        }, this.set = OO => {
          this.value = OO, SO.g.setItem(this.storageKey, OO);
          for (const DO of this.listeners) DO(OO)
        }
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
    }

    function uO(OO) {
      return "boolean" === typeof OO ? OO : null
    }
    const kO = new IO("codeEditorLightMode", !1, uO),
      aO = new IO("codeEditorAiHints", !0, uO),
      QO = new IO("codeEditorAiKeySafetyCheck", !0, uO, HO.featureFlags.isOwnTopLevelSite),
      LO = new IO("codeEditorErrorNotes", !0, uO),
      gO = new IO("codeEditorLogNotes", !1, uO),
      zO = new IO("codeEditorWhatRan", !1, uO),
      EO = new IO("codeEditorConsoleShown", !0, uO);

    function PO(OO) {
      const [DO, MO] = (0, TO.useState)(OO.get);
      return (0, TO.useEffect)((() => {
        const DO = OO.subscribe(MO);
        return MO(OO.get()), DO
      }), [OO]), [DO, OO.set]
    }
  },
  42251: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO
    });
    const TO = "CodeEditorPopup"
  },
  42301: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO,
      d: () => kO
    });
    var TO = MO(1804),
      SO = MO(42276),
      HO = MO(42293),
      IO = MO(42251);

    function uO(OO, DO, MO) {
      OO ? MO(!0) : TO.NotificationProvider.showPromptPopup({
        title: DO,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: IO.c
      }).getResult().then((OO => {
        !0 === OO && MO(!1)
      }))
    }

    function kO(OO) {
      uO(OO, "aiHelperSafetyCheck:offWarning", (OO => {
        SO.h.set(OO)
      }))
    }

    function aO(OO) {
      uO(OO, "codeEditorAiKeySafetyCheck:offWarning", HO.f.set)
    }
  },
  42324: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      f: () => HO,
      g: () => IO
    });
    var TO = MO(42234);

    function SO(OO, DO) {
      return "errors" === DO ? (0, TO.n)(OO.kind) : "logs" !== DO || ("log" === OO.kind || "result" === OO.kind)
    }

    function HO(OO) {
      return "pending" === OO.verdict
    }

    function IO(OO) {
      return OO.findLast((OO => !HO(OO)))
    }
  },
  42334: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO
    });
    var TO = MO(42234);

    function SO(OO) {
      var DO;
      let {
        kind: MO,
        text: TO,
        callback: SO,
        codeBlock: HO,
        location: IO
      } = OO;
      return JSON.stringify([MO, null !== SO && void 0 !== SO ? SO : null, null !== HO && void 0 !== HO ? HO : null, IO ? [IO.path, IO.line, null !== (DO = IO.column) && void 0 !== DO ? DO : null] : null, TO])
    }
    class HO {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(OO, DO, MO, HO, IO, uO) {
        var kO, aO;
        const QO = function(OO, DO) {
            return "log" === OO ? DO.replace(/^Log: /, "") : "error" === OO ? DO.replace(TO.l, "") : DO
          }(MO.kind, HO),
          LO = null !== (kO = MO.repeats) && void 0 !== kO ? kO : 1,
          gO = null === (aO = MO.codeBlock) || void 0 === aO ? void 0 : aO.pos,
          zO = SO({
            kind: MO.kind,
            text: QO,
            callback: MO.callback,
            codeBlock: gO,
            location: MO.location
          }),
          EO = this.outputRunEntryIds.get(zO),
          PO = void 0 === EO ? -1 : OO.findIndex((OO => OO.id === EO));
        if (-1 !== PO) {
          const MO = {
            ...OO[PO],
            count: OO[PO].count + LO,
            lastAt: uO
          };
          return {
            entries: [...OO.slice(0, PO), MO, ...OO.slice(PO + 1)],
            runs: DO
          }
        }
        const xO = {
          id: this.nextEntryId++,
          kind: MO.kind,
          text: QO,
          ...void 0 !== MO.callback ? {
            callback: MO.callback
          } : {},
          ...gO ? {
            codeBlock: gO
          } : {},
          ...MO.location ? {
            location: MO.location
          } : {},
          count: LO,
          lastAt: uO,
          runId: IO
        };
        if (this.outputRunEntryIds.set(zO, xO.id), OO.length < 500) return {
          entries: [...OO, xO],
          runs: DO
        };
        const XO = [...OO, xO],
          pO = XO.findIndex((OO => {
            let {
              kind: DO
            } = OO;
            return !(0, TO.n)(DO)
          })),
          wO = -1 === pO ? 0 : pO,
          CO = XO[wO],
          ZO = [...XO.slice(0, wO), ...XO.slice(wO + 1)],
          KO = SO(CO);
        return this.outputRunEntryIds.get(KO) === CO.id && this.outputRunEntryIds.delete(KO), {
          entries: ZO,
          runs: DO.filter((OO => OO.id >= ZO[0].runId))
        }
      }
    }
  },
  42326: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => aO,
      f: () => QO
    });
    var TO = MO(42234),
      SO = MO(5498),
      HO = MO(3372),
      IO = MO(42334),
      uO = MO(42324),
      kO = MO(42343);
    const aO = 2e4;
    const QO = new class {
      constructor(OO) {
        this.deps = OO, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new IO.e, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = OO => (this.listeners.add(OO), this.listen(), () => {
          this.listeners.delete(OO), this.stopIfUnheard()
        }), this.subscribeErrors = OO => (this.errorListeners.add(OO), this.listen(), () => {
          this.errorListeners.delete(OO), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), aO)
      }
      clear() {
        var OO, DO;
        this.entryMerger.forgetRepeats();
        const MO = null !== (OO = null === (DO = (0, uO.g)(this.state.runs)) || void 0 === DO ? void 0 : DO.id) && void 0 !== OO ? OO : 0,
          TO = this.state.runs.filter((OO => OO.id >= MO));
        this.setState({
          ...this.state,
          entries: [],
          runs: TO
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((OO => {
          this.addLine(OO)
        })), this.deps.source.subscribeActivity((OO => {
          this.addActivity(OO)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const OO of this.stopListening) OO();
          this.stopListening = []
        }
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.reset()
        })))
      }
      reset() {
        this.nextRunId = 1, this.entryMerger.forgetRepeats(), this.outputLoad = null, this.lateRunId = null, this.setState({
          entries: [],
          runs: [],
          activity: null
        })
      }
      withoutEmptyRuns(OO) {
        const DO = (0, uO.g)(this.state.runs),
          MO = new Set(this.state.entries.map((OO => OO.runId)));
        return OO.filter((OO => (0, uO.f)(OO) || OO === DO || MO.has(OO.id)))
      }
      addRun(OO, DO) {
        this.armLeave();
        const MO = "pending" === OO,
          TO = this.withoutEmptyRuns(this.state.runs),
          SO = TO.findIndex(uO.f),
          HO = MO || -1 === SO ? TO.length : SO,
          IO = HO === TO.length ? this.nextRunId : TO[HO].id;
        this.nextRunId++;
        const kO = {
            id: IO,
            startedAt: this.deps.now(),
            verdict: OO,
            callbacks: [],
            mine: DO
          },
          aO = TO.slice(HO).map((OO => ({
            ...OO,
            id: OO.id + 1
          }))),
          QO = [...TO.slice(0, HO), kO, ...aO];
        return MO ? this.setState({
          ...this.state,
          runs: QO
        }) : this.beginOutputRun(QO, OO), IO
      }
      beginOutputRun(OO, DO) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: OO,
          activity: "notStarted" === DO ? this.state.activity : null
        })
      }
      updateRun(OO, DO) {
        const MO = this.state.runs.map((MO => MO.id === OO ? {
          ...MO,
          ...DO
        } : MO));
        this.setState({
          ...this.state,
          runs: MO
        })
      }
      answerRun(OO) {
        var DO, MO, TO;
        const SO = this.state.runs.at(-1),
          HO = (null === SO || void 0 === SO ? void 0 : SO.id) === this.lateRunId && "unchanged" === SO.verdict && this.deps.now() - SO.startedAt < 6e4,
          IO = null !== (DO = this.state.runs.findLast(uO.f)) && void 0 !== DO ? DO : HO ? SO : void 0;
        if (!IO) return null;
        this.lateRunId = null;
        const kO = null !== (MO = null === (TO = (0, uO.g)(this.state.runs)) || void 0 === TO ? void 0 : TO.callbacks) && void 0 !== MO ? MO : [];
        return this.beginOutputRun(this.state.runs.map((DO => DO === IO ? {
          ...DO,
          verdict: OO,
          callbacks: []
        } : (0, uO.f)(DO) ? {
          ...DO,
          verdict: "unchanged",
          callbacks: kO
        } : DO)), OO), IO.id
      }
      settleUnansweredRuns() {
        var OO, DO;
        const MO = this.deps.now(),
          TO = this.state.runs.filter((OO => (0, uO.f)(OO) && MO - OO.startedAt >= aO));
        if (0 === TO.length) {
          const OO = this.state.runs.find(uO.f);
          return void(OO && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), OO.startedAt + aO - MO))
        }
        const SO = null !== (OO = null === (DO = (0, uO.g)(this.state.runs)) || void 0 === DO ? void 0 : DO.callbacks) && void 0 !== OO ? OO : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = TO[TO.length - 1].id;
        const HO = this.state.runs.map((OO => TO.includes(OO) ? {
          ...OO,
          verdict: "unchanged",
          callbacks: SO
        } : OO));
        this.setState({
          ...this.state,
          runs: HO
        })
      }
      followLoad(OO, DO) {
        var MO;
        const TO = this.outputLoad;
        if (null !== TO && OO <= TO.load && (null !== TO.runId || !DO)) return this.outputLoad = {
          ...TO,
          started: TO.started || DO
        }, this.outputLoad;
        const SO = null === TO && !DO && !this.state.runs.some(uO.f) ? null : null !== (MO = this.answerRun("running")) && void 0 !== MO ? MO : this.addRun("running", !1);
        return this.outputLoad = {
          load: OO,
          runId: SO,
          started: DO
        }, this.outputLoad
      }
      addLine(OO) {
        var DO;
        let {
          content: MO,
          worldCodeOutput: HO
        } = OO;
        if (!HO) return;
        this.armLeave();
        const IO = void 0 === HO.load ? null : this.followLoad(HO.load, "started" === HO.kind);
        if ("started" === HO.kind) {
          var kO;
          if (IO && null !== IO.runId) this.updateRun(IO.runId, {
            verdict: "running",
            callbacks: null !== (kO = HO.callbacks) && void 0 !== kO ? kO : [],
            mine: !0 === HO.submittedByYou
          });
          return
        }
        const aO = "notStarted" === HO.kind || "error" === HO.kind && HO.callback === TO.i;
        IO && null !== IO.runId && aO && !IO.started ? this.updateRun(IO.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== HO.kind || null !== (null === IO || void 0 === IO ? void 0 : IO.runId) && (IO || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const QO = (0, SO.c)(MO),
          LO = (0, uO.g)(this.state.runs),
          gO = null !== (DO = null === LO || void 0 === LO ? void 0 : LO.id) && void 0 !== DO ? DO : 0,
          zO = (0, TO.n)(HO.kind),
          {
            entries: EO,
            runs: PO
          } = this.entryMerger.add(this.state.entries, this.state.runs, HO, QO, gO, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: EO,
            runs: PO
          }), zO) {
          var xO;
          const OO = {
            text: QO,
            runId: gO,
            mine: null !== (xO = null === LO || void 0 === LO ? void 0 : LO.mine) && void 0 !== xO && xO
          };
          for (const DO of this.errorListeners) DO(OO)
        }
      }
      addActivity(OO) {
        let {
          load: DO,
          windowMs: MO,
          callbacks: TO
        } = OO;
        if (this.armLeave(), this.followLoad(DO, !1).load !== DO) return;
        const SO = this.deps.now(),
          HO = {
            windowMs: MO,
            callbacks: TO.map((OO => {
              let {
                callback: DO,
                runs: MO,
                recentRuns: TO,
                errors: HO,
                ms: IO,
                lastRanMsAgo: uO
              } = OO;
              return {
                callback: DO,
                runs: MO,
                recentRuns: TO,
                errors: HO,
                ms: IO,
                lastRanAt: null === uO ? null : SO - uO
              }
            })).sort(((OO, DO) => OO.callback.localeCompare(DO.callback)))
          };
        this.setState({
          ...this.state,
          activity: HO
        })
      }
      setState(OO) {
        this.state = OO;
        for (const DO of this.listeners) DO()
      }
    }({
      source: new kO.e,
      onNextLeave: HO.c,
      now: Date.now,
      setTimeout: (OO, DO) => {
        window.setTimeout(OO, DO)
      }
    })
  },
  42343: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    var TO = MO(18);
    class SO {
      subscribeChat(OO) {
        return (0, TO.o)("chat", OO)
      }
      subscribeActivity(OO) {
        return (0, TO.o)("worldCodeCallbackActivity", OO)
      }
      subscribeRuns(OO) {
        return (0, TO.o)("codeBlockRun", OO)
      }
    }
  },
  42260: (OO, DO, MO) => {
    MO.d(DO, {
      C: () => eO,
      F: () => RO,
      J: () => gO,
      M: () => WO,
      P: () => sO,
      S: () => AO,
      U: () => YO,
      c: () => EO,
      g: () => kO,
      k: () => PO,
      n: () => jO,
      r: () => uO,
      s: () => QO,
      v: () => zO,
      w: () => xO,
      z: () => CO
    });
    var TO = MO(4232),
      SO = MO(42257);
    const HO = "bloxd-world-code-directory-sync",
      IO = "handles",
      uO = "[INVALID SCHEMATIC PLACEHOLDER]";

    function kO(OO, DO) {
      return `${OO}::${DO}`
    }
    const aO = new Set(["node_modules", ".git"]);

    function QO() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function LO() {
      return new Promise(((OO, DO) => {
        const MO = indexedDB.open(HO, 1);
        MO.onupgradeneeded = () => {
          const OO = MO.result;
          OO.objectStoreNames.contains(IO) || OO.createObjectStore(IO)
        }, MO.onsuccess = () => {
          OO(MO.result)
        }, MO.onerror = () => {
          var OO;
          DO(null !== (OO = MO.error) && void 0 !== OO ? OO : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function gO(OO, DO) {
      const MO = await LO();
      try {
        await new Promise(((TO, SO) => {
          const HO = MO.transaction(IO, "readwrite");
          HO.objectStore(IO).put(DO, OO), HO.oncomplete = () => {
            TO()
          }, HO.onerror = () => {
            var OO;
            SO(null !== (OO = HO.error) && void 0 !== OO ? OO : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        MO.close()
      }
    }
    async function zO(OO) {
      const DO = await LO();
      try {
        return await new Promise(((MO, TO) => {
          const SO = DO.transaction(IO, "readonly").objectStore(IO).get(OO);
          SO.onsuccess = () => {
            var OO;
            MO(null !== (OO = SO.result) && void 0 !== OO ? OO : null)
          }, SO.onerror = () => {
            var OO;
            TO(null !== (OO = SO.error) && void 0 !== OO ? OO : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        DO.close()
      }
    }
    async function EO(OO) {
      const DO = await LO();
      try {
        await new Promise(((MO, TO) => {
          const SO = DO.transaction(IO, "readwrite");
          SO.objectStore(IO).delete(OO), SO.oncomplete = () => {
            MO()
          }, SO.onerror = () => {
            var OO;
            TO(null !== (OO = SO.error) && void 0 !== OO ? OO : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        DO.close()
      }
    }
    async function PO(OO) {
      const DO = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await OO.queryPermission(DO) || "granted" === await OO.requestPermission(DO)
    }
    async function xO(OO) {
      if (!QO()) return null;
      try {
        const DO = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await gO(OO, DO), DO
      } catch (DO) {
        if (function(OO) {
            return OO instanceof DOMException && "AbortError" === OO.name
          }(DO)) return null;
        throw DO
      }
    }

    function XO(OO) {
      return OO.startsWith(".") || aO.has(OO)
    }

    function pO(OO) {
      if (!OO) return !0;
      const DO = OO.split("/");
      for (const MO of DO)
        if ("" === MO || "." === MO || ".." === MO) return !1;
      return !0
    }
    async function wO(OO, DO, MO) {
      for await (const [HO, IO] of OO.entries()) {
        if ("directory" === IO.kind) {
          if (XO(HO)) continue;
          const OO = DO ? `${DO}/${HO}` : HO;
          if (!pO(OO)) continue;
          await wO(IO, OO, MO);
          continue
        }
        const OO = DO ? `${DO}/${HO}` : HO;
        if (!(0, TO.v)(OO) && !(0, SO.b)(OO)) continue;
        const uO = await IO.getFile();
        MO[OO] = (0, SO.b)(OO) ? await yO(uO) : await uO.text()
      }
    }
    async function CO(OO) {
      const DO = {};
      return await wO(OO, "", DO), DO
    }

    function ZO(OO) {
      return !(!OO || OO !== OO.trim() || OO.startsWith("/") || OO.includes("\\") || OO.includes("\0")) && pO(OO)
    }
    async function KO(OO, DO, MO) {
      const TO = DO.split("/"),
        SO = TO[TO.length - 1];
      let HO = OO;
      for (let IO = 0; IO < TO.length - 1; IO++) HO = await HO.getDirectoryHandle(TO[IO], {
        create: MO
      });
      return {
        dir: HO,
        fileName: SO
      }
    }
    async function UO(OO, DO, MO) {
      if (!ZO(DO)) throw new Error(`Refusing to write unsafe path: ${DO}`);
      const {
        dir: TO,
        fileName: SO
      } = await KO(OO, DO, !0), HO = await TO.getFileHandle(SO, {
        create: !0
      }), IO = await HO.createWritable();
      await IO.write(MO), await IO.close()
    }
    async function sO(OO, DO, MO) {
      const TO = await async function(OO, DO) {
        if (!ZO(DO)) return null;
        try {
          const {
            dir: MO,
            fileName: TO
          } = await KO(OO, DO, !1), SO = await MO.getFileHandle(TO), HO = await SO.getFile();
          return await HO.text()
        } catch (MO) {
          if (MO instanceof DOMException && ("NotFoundError" === MO.name || "NotAllowedError" === MO.name)) return null;
          throw MO
        }
      }(OO, DO);
      TO !== MO && await UO(OO, DO, MO)
    }
    async function AO(OO, DO, MO) {
      if (!(0, TO.v)(DO) && !(0, SO.b)(DO)) throw new Error(`Refusing to write non-allowlisted path: ${DO}`);
      if ((0, SO.b)(DO)) {
        if (await iO(OO, DO) === uO) throw new Error(`Move the binary schematic ${DO} outside the linked folder before syncing its placeholder`)
      }
      await UO(OO, DO, MO)
    }
    async function RO(OO, DO) {
      if (!ZO(DO)) throw new Error(`Refusing to remove unsafe path: ${DO}`);
      try {
        const {
          dir: MO,
          fileName: TO
        } = await KO(OO, DO, !1);
        await MO.removeEntry(TO)
      } catch (MO) {
        if (MO instanceof DOMException && ("NotFoundError" === MO.name || "NotAllowedError" === MO.name)) return;
        throw MO
      }
    }
    async function jO(OO, DO) {
      if (!ZO(DO)) return null;
      try {
        const MO = DO.split("/");
        let TO = OO;
        for (const OO of MO) TO = await TO.getDirectoryHandle(OO);
        return TO
      } catch (MO) {
        if (MO instanceof DOMException && ("NotFoundError" === MO.name || "NotAllowedError" === MO.name)) return null;
        throw MO
      }
    }
    async function eO(OO, DO) {
      if ((0, TO.v)(DO) || (0, SO.b)(DO)) {
        if ((0, SO.b)(DO)) {
          if (await iO(OO, DO) === uO) throw new Error(`Refusing to remove a binary schematic: ${DO}`)
        }
        await RO(OO, DO)
      }
    }
    async function yO(OO) {
      if (OO.size > 64) return uO;
      const DO = await OO.text();
      return Array.from(DO).some((OO => {
        const DO = OO.charCodeAt(0);
        return DO < 9 || DO > 13 && DO < 32 || 65533 === DO
      })) ? uO : DO
    }
    async function iO(OO, DO) {
      try {
        const {
          dir: MO,
          fileName: TO
        } = await KO(OO, DO, !1);
        return await yO(await (await MO.getFileHandle(TO)).getFile())
      } catch (MO) {
        if (MO instanceof DOMException && "NotFoundError" === MO.name) return null;
        throw MO
      }
    }
    async function YO(OO, DO) {
      const MO = await CO(OO);
      for (const TO of Object.keys(MO)) TO in DO || (0, SO.b)(TO) || await eO(OO, TO);
      for (const [HO, IO] of Object.entries(DO))((0, TO.v)(HO) || (0, SO.b)(HO)) && await AO(OO, HO, IO)
    }

    function WO(OO, DO) {
      var MO, TO;
      let SO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const HO = null !== (MO = SO.debounceMs) && void 0 !== MO ? MO : 300,
        IO = null !== (TO = SO.pollMs) && void 0 !== TO ? TO : 1e3;
      let uO = !1,
        kO = null,
        aO = null,
        QO = null;
      const LO = () => {
          uO || (kO && clearTimeout(kO), kO = setTimeout((() => {
            kO = null, gO()
          }), HO))
        },
        gO = async () => {
          if (!uO) try {
            if (!await PO(OO, "readwrite")) return;
            const MO = await CO(OO);
            uO || DO(MO)
          } catch (MO) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", MO)
          }
        };
      gO();
      const zO = window.FileSystemObserver;
      if (zO) try {
        QO = new zO((() => {
          LO()
        })), QO.observe(OO, {
          recursive: !0
        })
      } catch (EO) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", EO), QO = null
      }
      return QO || (aO = setInterval((() => {
        LO()
      }), IO)), () => {
        uO = !0, kO && clearTimeout(kO), aO && clearInterval(aO), QO && QO.disconnect()
      }
    }
  },
  41879: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => pO
    });
    var TO = MO(1564),
      SO = MO(63),
      HO = MO(80),
      IO = MO(1489),
      uO = MO(1348),
      kO = MO.n(uO),
      aO = MO(2341),
      QO = MO(1844),
      LO = MO(1579),
      gO = MO(1960),
      zO = MO(2222),
      EO = MO(1957),
      PO = MO(1933),
      xO = MO(1386);
    const XO = 14;

    function pO(OO) {
      let {
        className: DO,
        triggerElementRef: MO,
        options: uO
      } = OO;
      const {
        t: pO
      } = (0, IO.E)(), [wO, CO] = (0, SO.useState)(!1), [ZO, KO] = (0, SO.useState)({
        x: 0,
        y: 0
      }), UO = (0, SO.useRef)(null);
      (0, SO.useEffect)((() => {
        let OO = null;
        const DO = DO => {
            OO = {
              x: DO.clientX,
              y: DO.clientY
            }
          },
          TO = DO => {
            if (null === OO || !(0, EO.c)(OO, DO)) return;
            OO = null;
            const MO = XO * (0, aO.getRemInPx)();
            KO({
              x: Math.min(DO.clientX, window.innerWidth - MO - 5),
              y: DO.clientY
            }), CO((OO => !OO))
          },
          SO = OO => {
            var DO;
            null !== (DO = UO.current) && void 0 !== DO && DO.contains(OO.relatedTarget) || CO(!1)
          },
          HO = MO.current;
        return HO.addEventListener("pointerdown", DO), HO.addEventListener("pointerup", TO), HO.addEventListener("mouseleave", SO), () => {
          HO.removeEventListener("pointerdown", DO), HO.removeEventListener("pointerup", TO), HO.removeEventListener("mouseleave", SO)
        }
      }), [MO]), (0, SO.useEffect)((() => {
        if (wO) return (0, zO.b)("pointerdown", (OO => {
          !UO.current || UO.current.contains(OO.target) || MO.current.contains(OO.target) || CO(!1)
        }))
      }), [wO, MO]), (0, SO.useLayoutEffect)((() => {
        if (!wO || !UO.current) return;
        const OO = UO.current.getBoundingClientRect().height,
          DO = Math.max(5, window.innerHeight - OO - 5);
        ZO.y > DO && KO({
          x: ZO.x,
          y: DO
        })
      }), [wO, ZO]), (0, LO.r)("popup", UO, (() => {
        CO(!1)
      }), wO);
      const sO = uO.filter((OO => !1 !== OO.show));
      return wO && 0 !== sO.length ? (0, HO.createPortal)((0, xO.jsx)(TO.b, {
        level: 3,
        surface: "raised",
        ref: UO,
        className: kO()("FloatingActions", {
          [DO]: DO
        }),
        style: {
          width: `${XO}rem`,
          top: ZO.y,
          left: ZO.x
        },
        children: sO.map((OO => {
          let {
            icon: DO,
            text: MO,
            onPointerDown: TO,
            analyticsClick: SO
          } = OO;
          return (0, xO.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: OO => {
              void 0 !== SO && (0, gO.reportAnalyticsClick)(SO), TO(OO), CO(!1), OO.stopPropagation()
            },
            children: [(0, xO.jsx)(QO.b, {
              name: DO
            }), (0, xO.jsx)("div", {
              children: pO(MO)
            })]
          }, MO)
        }))
      }), (0, PO.e)()) : null
    }
  },
  41887: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => LO
    });
    var TO = MO(2627),
      SO = MO(4256),
      HO = MO(41896),
      IO = MO(41904);
    const uO = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function kO(OO, DO) {
      return async () => function(OO, DO, MO) {
        return null === DO ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : DO.ok ? {
          message: {
            key: uO[OO.type]
          },
          next: MO
        } : {
          message: {
            fromServer: DO.message
          },
          next: null
        }
      }(OO, await (0, HO.g)(OO), DO())
    }

    function aO(OO) {
      return {
        kind: "act",
        icon: "gavel",
        text: "lobbyManageEntry:ban",
        destructive: !0,
        confirm: "lobbyManageEntry:banConfirm",
        analyticsClick: {
          id: "lobby_manage.ban",
          value: "profile_card"
        },
        run: kO({
          type: "ban",
          name: OO
        }, (() => function(OO) {
          return {
            kind: "act",
            icon: "user-unlock",
            text: "lobbyManageEntry:unban",
            destructive: !1,
            confirm: null,
            analyticsClick: {
              id: "lobby_manage.unban",
              value: "profile_card"
            },
            run: kO({
              type: "unban",
              name: OO
            }, (() => null))
          }
        }(OO)))
      }
    }

    function QO(OO, DO) {
      if (null === OO) return [];
      const MO = [],
        TO = function(OO, DO) {
          var MO, TO;
          return null !== (MO = null !== (TO = OO.here.find((OO => OO.name === DO))) && void 0 !== TO ? TO : OO.away.find((OO => OO.name === DO))) && void 0 !== MO ? MO : null
        }(OO, DO);
      var HO, uO;
      null !== TO && void 0 !== TO && TO.can.kick && MO.push((HO = DO, uO = TO.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: kO({
          type: "kick",
          name: HO
        }, (() => uO ? aO(HO) : null))
      })), null !== TO && void 0 !== TO && TO.can.ban && MO.push(aO(DO));
      const QO = null !== TO && (0, IO.i)(TO).length > 0;
      let LO = "lobbyManageEntry:manageLobby";
      return QO && (LO = "none" === TO.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), MO.push({
        kind: "leave",
        icon: "users-gear",
        text: LO,
        destructive: !1,
        onClick: () => {
          (0, SO.h)({
            page: "players",
            focusName: DO,
            source: QO ? "profile_card_role" : "profile_card"
          })
        }
      }), MO
    }

    function LO(OO) {
      var DO;
      return QO(null !== (DO = TO.c.get("lobbyManage")) && void 0 !== DO ? DO : null, OO)
    }
  },
  41896: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => QO,
      g: () => kO
    });
    var TO = MO(1960),
      SO = MO(2627),
      HO = MO(2601);
    const IO = 1e4;
    let uO = 0;

    function kO(OO) {
      const DO = ++uO;
      return new Promise((MO => {
        const uO = DO => {
            kO(), clearTimeout(aO), !1 === (null === DO || void 0 === DO ? void 0 : DO.ok) && (0, TO.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: OO.type
            }), MO(DO)
          },
          kO = SO.c.subscribe("lobbyManage", (OO => {
            const MO = function(OO, DO) {
              var MO;
              return null !== (MO = null === OO || void 0 === OO ? void 0 : OO.results.find((OO => OO.requestId === DO))) && void 0 !== MO ? MO : null
            }(OO, DO);
            null !== MO && uO(MO)
          })),
          aO = setTimeout((() => {
            uO(null)
          }), IO);
        HO.gameBridge.send("lobbyManage", {
          ...OO,
          requestId: DO
        })
      }))
    }
    const aO = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class QO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kO;
        this.onChange = OO, this.sendAction = DO, this.pending = new Map, this.statuses = new Map
      }
      send(OO, DO, MO) {
        var TO;
        return this.statuses.delete(DO), this.pending.set(DO, (null !== (TO = this.pending.get(DO)) && void 0 !== TO ? TO : 0) + 1), this.sendAction(OO).then((OO => {
          var TO;
          const SO = null !== OO && void 0 !== OO ? OO : {
              requestId: -1,
              ok: !1,
              message: aO
            },
            HO = (null !== (TO = this.pending.get(DO)) && void 0 !== TO ? TO : 1) - 1;
          HO > 0 ? this.pending.set(DO, HO) : this.pending.delete(DO);
          const IO = !SO.ok || SO.message.length > 0 ? SO.message : null === MO ? null : [MO];
          return null !== IO && this.statuses.set(DO, {
            ok: SO.ok,
            text: IO,
            until: Date.now() + 4e3
          }), this.onChange(), SO
        }))
      }
      show(OO, DO) {
        this.statuses.set(OO, {
          ...DO,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(OO) {
        for (const [DO, MO] of this.statuses) MO.until <= OO && this.statuses.delete(DO)
      }
      nextDeadline() {
        let OO = null;
        for (const MO of this.statuses.values()) {
          var DO;
          OO = Math.min(null !== (DO = OO) && void 0 !== DO ? DO : 1 / 0, MO.until)
        }
        return OO
      }
      statusOf(OO, DO) {
        const MO = this.statuses.get(OO);
        return !MO || MO.until <= DO ? null : {
          ok: MO.ok,
          text: MO.text
        }
      }
      isPending(OO) {
        return this.pending.has(OO)
      }
    }
  },
  41904: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      g: () => LO,
      h: () => QO,
      i: () => aO,
      l: () => IO,
      m: () => TO,
      n: () => HO
    });
    const TO = 2;

    function SO(OO, DO, MO) {
      const TO = OO.filter((OO => OO.name !== DO)),
        SO = TO.filter((OO => "none" === OO.role)).sort(((OO, DO) => DO.at - OO.at)),
        HO = TO.filter((OO => "none" !== OO.role)).sort(((OO, DO) => MO.indexOf(OO.role) - MO.indexOf(DO.role) || DO.at - OO.at));
      return [...OO.some((OO => OO.name === DO)) && null !== DO ? [DO] : [], ...[...SO, ...HO].map((OO => OO.name))]
    }

    function HO(OO, DO) {
      const MO = OO.banned.map((OO => OO.name)),
        TO = new Set(MO);
      return {
        here: SO(OO.here, DO, OO.roles.map((OO => OO.role))),
        away: OO.away.filter((OO => !TO.has(OO.name))).map((OO => OO.name)),
        banned: MO
      }
    }

    function IO(OO, DO, MO) {
      const TO = new Set([...OO.here, ...OO.away, ...OO.banned]),
        SO = HO(DO, MO),
        IO = DO => {
          const MO = SO[DO].filter((OO => !TO.has(OO)));
          for (const OO of MO) TO.add(OO);
          return [...OO[DO], ...MO]
        };
      return {
        here: IO("here"),
        away: IO("away"),
        banned: IO("banned")
      }
    }

    function uO(OO, DO) {
      const MO = OO.here.find((OO => OO.name === DO));
      if (MO) return {
        section: "here",
        player: MO
      };
      const TO = OO.banned.find((OO => OO.name === DO));
      if (TO) return {
        section: "banned",
        bannedAt: TO.at
      };
      const SO = OO.away.find((OO => OO.name === DO));
      return SO ? {
        section: "away",
        player: SO
      } : {
        section: "gone"
      }
    }
    const kO = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function aO(OO) {
      const DO = OO.can.roles.filter((DO => "none" !== DO || "none" !== OO.role));
      return DO.some((DO => DO !== OO.role)) ? DO : []
    }

    function QO(OO, DO) {
      if ("banned" === OO.section) return {
        ...kO,
        unban: !0
      };
      if ("gone" === OO.section) return kO;
      const {
        player: MO
      } = OO, TO = "here" === OO.section, SO = aO(MO), HO = TO && DO && null !== MO.gamemode && MO.can.gamemode;
      return {
        gamemode: HO,
        roles: SO,
        fixedRole: 0 !== SO.length || "none" === MO.role && !HO ? null : MO.role,
        kick: TO && MO.can.kick,
        ban: MO.can.ban,
        unban: !1
      }
    }

    function LO(OO, DO) {
      return OO.here.filter((OO => OO.name !== DO && "none" === OO.role && OO.can.kick)).length
    }
  },
  42268: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      h: () => uO
    });
    var TO = MO(63),
      SO = MO(4238),
      HO = MO(41896);

    function IO() {
      const OO = (0, SO.i)("lobbyManage"),
        [DO, MO] = (0, TO.useReducer)((OO => OO + 1), 0),
        [IO] = (0, TO.useState)((() => new HO.e(MO)));
      return (0, TO.useEffect)((() => {
        const OO = IO.nextDeadline();
        if (null === OO) return;
        const DO = setTimeout((() => {
          IO.expire(Date.now()), MO()
        }), Math.max(0, OO - Date.now()));
        return () => {
          clearTimeout(DO)
        }
      })), (0, TO.useMemo)((() => null === OO ? null : {
        state: OO,
        send: (OO, DO, TO) => {
          const SO = IO.send(OO, DO, null !== TO && void 0 !== TO ? TO : null);
          return MO(), SO
        },
        statusOf: OO => IO.statusOf(OO, Date.now()),
        showStatus: (OO, DO) => {
          IO.show(OO, DO)
        },
        isPending: OO => IO.isPending(OO)
      }), [OO, DO, IO])
    }

    function uO() {
      const [OO, DO] = (0, TO.useState)(new Map);
      return {
        get: DO => OO.get(DO),
        hold: (0, TO.useCallback)(((OO, MO, TO) => {
          DO((DO => new Map(DO).set(OO, MO))), TO.then((() => {
            DO((DO => {
              const MO = new Map(DO);
              return MO.delete(OO), MO
            }))
          }))
        }), [])
      }
    }
  },
  38403: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => gO,
      e: () => EO
    });
    var TO = MO(63),
      SO = MO(1804),
      HO = MO(1489),
      IO = MO(1951),
      uO = MO(6472),
      kO = MO(7858),
      aO = MO(1564),
      QO = MO(1602),
      LO = MO(1386);

    function gO(OO) {
      let {
        loading: DO,
        schematics: MO,
        onSchematicPicked: TO,
        selectedSchematicIdList: SO = [],
        disableAutoExport: kO
      } = OO;
      const {
        t: aO
      } = (0, HO.E)();
      return (0, LO.jsxs)("div", {
        className: "SchematicList",
        children: [DO && (0, LO.jsx)(IO.c, {}), !DO && 0 === MO.length && (0, LO.jsx)("div", {
          className: "NoSchematicsText",
          children: aO("worldBuilder:noSavedSchematic")
        }), !DO && MO.map((OO => (0, LO.jsx)(uO.h, {
          source: {
            type: "schematic",
            schematic: OO
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            TO(OO)
          },
          isSelected: SO.includes(OO.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: OO.isAutoExported && kO,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, OO.schematicId)))]
      })
    }

    function zO(OO) {
      let {
        ownedSchematics: DO,
        currentWorldSchematicId: MO,
        onClose: SO
      } = OO;
      const {
        t: IO
      } = (0, HO.E)(), [uO, zO] = (0, TO.useState)(null);
      return (0, LO.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === uO && (0, LO.jsxs)(LO.Fragment, {
          children: [(0, LO.jsx)(QO.b, {
            role: "heading",
            "aria-level": 1,
            children: IO("worldBuilder:schematicList")
          }), (0, LO.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, LO.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: IO("worldBuilder:clickSchematicForOptions")
            }), (0, LO.jsx)(aO.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, LO.jsx)(gO, {
                loading: !1,
                schematics: DO,
                onSchematicPicked: OO => {
                  zO(OO)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== uO && (0, LO.jsx)(kO.d, {
          schematic: uO,
          inSourceWorld: uO.schematicId === MO,
          onSchematicUpdate: OO => {
            zO(OO)
          },
          onClose: () => {
            zO(null), SO()
          }
        })]
      })
    }

    function EO(OO) {
      let {
        ownedSchematics: DO,
        currentWorldSchematicId: MO,
        onClose: TO
      } = OO;
      SO.NotificationProvider.showCustomPopup({
        body: OO => (0, LO.jsx)(zO, {
          ownedSchematics: DO,
          currentWorldSchematicId: MO,
          onClose: OO
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: TO,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  38687: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => sO,
      f: () => KO,
      i: () => UO,
      j: () => EO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(80),
      uO = MO(1821),
      kO = MO(1940),
      aO = MO(1812),
      QO = MO(1579),
      LO = MO(1489),
      gO = MO(38696),
      zO = MO(1386);

    function EO(OO) {
      const [DO, MO] = (0, HO.useState)((() => (0, gO.l)(OO)));
      return (0, HO.useEffect)((() => (MO((0, gO.l)(OO)), (0, gO.P)((() => {
        MO((0, gO.l)(OO))
      })))), [OO]), DO
    }

    function PO(OO, DO) {
      "function" === typeof OO ? OO(DO) : OO && (OO.current = DO)
    }

    function xO(OO) {
      let {
        tutorial: DO,
        step: MO,
        enabled: TO = !0
      } = OO;
      const SO = EO(DO);
      return TO && SO === MO
    }

    function XO(OO, DO) {
      const MO = (0, gO.p)(OO),
        TO = MO.indexOf(DO);
      return !MO.slice(TO + 1).some((DO => (0, gO.w)(OO, DO)))
    }

    function pO(OO, DO, MO, TO) {
      let {
        tutorial: SO,
        step: HO,
        waitForClick: IO = !1,
        onPrevious: uO
      } = OO;
      const kO = DO && (0, gO.u)(SO, HO),
        aO = DO && !XO(SO, HO),
        LO = IO ? TO : MO;
      let zO = null;
      kO ? zO = () => {
        null === uO || void 0 === uO || uO(), (0, gO.t)(SO, HO)
      } : aO && (zO = () => {
        (0, gO.h)(SO)
      }), (0, QO.r)("popup", null !== LO && void 0 !== LO ? LO : MO, zO, DO && null !== LO, null, kO ? void 0 : "controller:menusSkipTutorial")
    }

    function wO(OO) {
      let {
        tutorial: DO,
        step: MO,
        text: TO,
        waitForClick: SO = !1,
        onPrevious: HO
      } = OO;
      const {
        t: IO
      } = (0, LO.E)(), uO = XO(DO, MO);
      return (0, zO.jsxs)(zO.Fragment, {
        children: [(0, zO.jsx)("div", {
          className: "TutorialStepText",
          children: TO
        }), (0, zO.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, gO.u)(DO, MO) && (0, zO.jsx)(kO.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === HO || void 0 === HO || HO(), (0, gO.t)(DO, MO)
            },
            children: IO("tutorial:back")
          }), !SO && (0, zO.jsx)(kO.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, gO.e)(MO)
            },
            padDefaultFocus: !0,
            children: IO(uO ? "tutorial:done" : "tutorial:next")
          }), !uO && (0, zO.jsx)(kO.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, gO.h)(DO)
            },
            children: IO("tutorial:skip")
          })]
        })]
      })
    }
    const CO = 6;

    function ZO(OO) {
      let {
        rect: DO,
        margin: MO
      } = OO;
      const TO = Math.max(0, DO.top - MO),
        SO = DO.bottom + MO,
        HO = Math.max(0, DO.left - MO),
        IO = DO.right + MO;
      return (0, zO.jsxs)(zO.Fragment, {
        children: [(0, zO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: TO
          }
        }), (0, zO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: SO,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, zO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: TO,
            left: 0,
            width: HO,
            height: SO - TO
          }
        }), (0, zO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: TO,
            left: IO,
            right: 0,
            height: SO - TO
          }
        })]
      })
    }

    function KO(OO) {
      let {
        target: DO,
        placement: MO,
        boxRef: TO,
        className: kO,
        spotlight: QO = !0,
        spotlightMargin: LO = CO,
        children: gO
      } = OO;
      const {
        getArrowProps: EO,
        getTooltipProps: PO,
        setTooltipRef: xO,
        setTriggerRef: XO,
        update: pO
      } = (0, uO.d)({
        placement: MO,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, LO]
      });
      (0, HO.useLayoutEffect)((() => {
        XO(DO)
      }), [DO, XO]);
      const wO = function(OO, DO) {
        const [MO, TO] = (0, HO.useState)(null);
        return (0, HO.useEffect)((() => {
          if (!DO || !OO) return void TO(null);
          let MO = 0,
            SO = null;
          const HO = () => {
            const DO = OO.getBoundingClientRect();
            SO && DO.left === SO.left && DO.top === SO.top && DO.width === SO.width && DO.height === SO.height || (SO = DO, TO(DO)), MO = requestAnimationFrame(HO)
          };
          return HO(), () => {
            cancelAnimationFrame(MO)
          }
        }), [OO, DO]), MO
      }(DO, QO);
      (0, HO.useEffect)((() => {
        null === pO || void 0 === pO || pO()
      }), [wO, pO]), (0, HO.useEffect)((() => {
        if (QO || !DO || !pO) return;
        const OO = new ResizeObserver((() => {
          pO()
        }));
        return OO.observe(DO), DO.parentElement && OO.observe(DO.parentElement), () => {
          OO.disconnect()
        }
      }), [DO, QO, pO]), (0, HO.useEffect)((() => {
        QO && (null === DO || void 0 === DO || DO.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [DO, QO]);
      const KO = (0, HO.useCallback)((OO => {
        xO(OO), TO && (TO.current = OO)
      }), [xO, TO]);
      return (0, IO.createPortal)((0, zO.jsxs)(zO.Fragment, {
        children: [wO && (0, zO.jsx)(ZO, {
          rect: wO,
          margin: LO
        }), (0, zO.jsxs)("div", {
          ref: KO,
          ...PO({
            className: SO()("tooltip-container SmallTextLight TutorialStep", kO)
          }),
          children: [gO, (0, zO.jsx)("div", {
            ...EO({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, aO.g)())
    }
    const UO = (0, HO.forwardRef)((function(OO, DO) {
      let {
        placement: MO = "right",
        children: TO,
        ...SO
      } = OO;
      const IO = xO(SO),
        uO = (0, HO.useRef)(null),
        kO = (0, HO.useRef)(null);
      pO(SO, IO, uO, kO);
      const [aO, QO] = (0, HO.useState)(null), LO = TO.ref, gO = (0, HO.useCallback)((OO => {
        kO.current = OO, QO(OO), PO(DO, OO), PO(LO, OO)
      }), [DO, LO]);
      return (0, zO.jsxs)(zO.Fragment, {
        children: [(0, HO.cloneElement)(TO, {
          ref: gO
        }), IO && (0, zO.jsx)(KO, {
          target: aO,
          placement: MO,
          boxRef: uO,
          children: (0, zO.jsx)(wO, {
            ...SO
          })
        })]
      })
    }));

    function sO(OO) {
      const DO = xO(OO),
        MO = (0, HO.useRef)(null);
      return pO(OO, DO, MO, null), DO ? (0, IO.createPortal)((0, zO.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, zO.jsx)("div", {
          ref: MO,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, zO.jsx)(wO, {
            ...OO
          })
        })
      }), (0, aO.g)()) : null
    }
  },
  42244: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(2631),
      SO = MO(2627),
      HO = MO(2601);

    function IO() {
      var OO, DO;
      const MO = null === (OO = SO.c.get("shopInfo")) || void 0 === OO || null === (DO = OO[TO.o]) || void 0 === DO ? void 0 : DO.items[TO.q];
      !MO || MO.hidden ? HO.gameBridge.send("sendChatMessage", {
        xu: "//export",
        channelName: null
      }) : HO.gameBridge.send("buyShopItem", {
        categoryKey: TO.o,
        itemKey: TO.q,
        userInput: ""
      })
    }
  },
  38696: (OO, DO, MO) => {
    MO.d(DO, {
      D: () => lO,
      H: () => dO,
      L: () => fO,
      P: () => qO,
      c: () => kO,
      e: () => eO,
      g: () => uO,
      h: () => WO,
      l: () => RO,
      p: () => KO,
      t: () => YO,
      u: () => iO,
      w: () => AO,
      z: () => NO
    });
    var TO = MO(27);
    const SO = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      HO = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      IO = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      uO = HO.filter((OO => "docsButton" !== OO)),
      kO = IO.filter((OO => "aiHelperButton" !== OO)),
      aO = "codeEditorTutorials",
      QO = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      LO = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let gO = null,
      zO = null;
    const EO = new Set,
      PO = new Set;
    let xO = null;
    const XO = new Set,
      pO = new Set;

    function wO() {
      pO.forEach((OO => {
        OO()
      }))
    }

    function CO() {
      if (!gO) {
        const OO = TO.g.getItem(aO);
        gO = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof OO && null !== OO ? OO : {}
        }
      }
      return gO
    }

    function ZO(OO) {
      const DO = CO();
      DO[OO] || (gO = {
        ...DO,
        [OO]: !0
      }, TO.g.setItem(aO, gO))
    }

    function KO(OO) {
      return "docsOverview" === OO ? HO : "aiHelperOverview" === OO ? IO : zO ? SO[zO] : []
    }

    function UO(OO) {
      return ("worldCodeButton" !== OO || !CO().worldCodeIntroShown) && !XO.has(OO)
    }

    function sO(OO) {
      var DO;
      return (null === (DO = xO) || void 0 === DO ? void 0 : DO.name) === OO ? xO.stepsDone : EO
    }

    function AO(OO, DO) {
      if (! function(OO) {
          return xO ? xO.name === OO : "welcome" === OO
        }(OO) || !UO(DO) || sO(OO).has(DO)) return !1;
      if (xO) return !0;
      const MO = QO[DO];
      return MO ? !CO()[MO] || PO.has(DO) : !CO()[LO[OO]]
    }

    function RO(OO) {
      var DO;
      return null !== (DO = KO(OO).find((DO => AO(OO, DO)))) && void 0 !== DO ? DO : null
    }

    function jO(OO) {
      var DO;
      ZO(LO[OO]), (null === (DO = xO) || void 0 === DO ? void 0 : DO.name) === OO && (xO = null)
    }

    function eO(OO) {
      const DO = (xO ? [xO.name] : ["welcome", "docsOverview"]).find((DO => RO(DO) === OO));
      if (!DO) return;
      sO(DO).add(OO);
      const MO = QO[OO];
      MO && (ZO(MO), xO || PO.add(OO)), null === RO(DO) && jO(DO), wO()
    }

    function yO(OO, DO) {
      const MO = KO(OO),
        TO = sO(OO);
      for (let SO = MO.indexOf(DO) - 1; SO >= 0; SO--)
        if (TO.has(MO[SO]) && UO(MO[SO])) return MO[SO];
      return null
    }

    function iO(OO, DO) {
      return null !== yO(OO, DO)
    }

    function YO(OO, DO) {
      const MO = yO(OO, DO);
      MO && (sO(OO).delete(MO), wO())
    }

    function WO(OO) {
      jO(OO), "welcome" === OO && KO("welcome").forEach((OO => {
        const DO = QO[OO];
        DO && ZO(DO)
      })), wO()
    }

    function fO(OO) {
      xO = {
        name: OO,
        stepsDone: new Set
      }, wO()
    }

    function NO() {
      (xO || 0 !== EO.size || 0 !== PO.size) && (xO = null, EO.clear(), PO.clear(), wO())
    }

    function lO(OO, DO) {
      const MO = DO ? OO : zO === OO ? null : zO;
      MO !== zO && (zO = MO, wO())
    }

    function dO(OO, DO) {
      XO.has(OO) === DO && (DO ? XO.delete(OO) : XO.add(OO), wO())
    }

    function qO(OO) {
      return pO.add(OO), () => {
        pO.delete(OO)
      }
    }
  },
  41313: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => QO,
      E: () => LO,
      G: () => wO,
      K: () => XO,
      O: () => pO,
      S: () => ZO,
      b: () => SO,
      f: () => EO,
      j: () => IO,
      m: () => PO,
      o: () => CO,
      r: () => gO,
      u: () => KO,
      y: () => HO
    });
    var TO = MO(2555);
    const SO = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function HO(OO) {
      return (0, TO.p)(OO.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function IO(OO, DO) {
      const {
        numLines: MO,
        charsPerLine: TO
      } = SO[DO];
      return UO(OO, MO, TO, !1)
    }
    const uO = 7 / 8,
      kO = .25,
      aO = 8;

    function QO(OO, DO) {
      return {
        width: Math.min(OO, aO) - 2 * kO,
        height: Math.min(DO, aO) - 2 * kO
      }
    }

    function LO(OO, DO, MO) {
      const TO = QO(OO, DO),
        {
          numLines: HO,
          charsPerLine: IO
        } = SO[MO];
      return {
        numLines: Math.max(1, Math.floor(HO / uO * TO.height)),
        charsPerLine: Math.max(1, Math.floor(IO * TO.width))
      }
    }

    function gO(OO, DO, MO, TO) {
      const {
        numLines: SO,
        charsPerLine: HO
      } = LO(MO, TO, DO);
      return UO(OO, SO, HO, !1)
    }
    const zO = Math.max(...SO.map(((OO, DO) => {
        const {
          numLines: MO,
          charsPerLine: TO
        } = LO(aO, aO, DO);
        return MO * (3 * TO + 1)
      }))),
      EO = (Math.max(17e3, zO + 1e3), 32e3);

    function PO(OO) {
      return OO.slice(0, EO)
    }
    const xO = 512e3,
      XO = 64,
      pO = xO;

    function wO(OO) {
      const DO = Math.max(0, pO - OO);
      return Math.min(xO, DO)
    }

    function CO(OO, DO) {
      return OO.slice(0, wO(DO))
    }
    const ZO = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      pI: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function KO(OO, DO) {
      const {
        numLines: MO,
        charsPerLine: TO
      } = ZO[DO];
      return UO(OO, MO, TO, !1)
    }

    function UO(OO, DO, MO, TO, SO) {
      (SO || TO) && (OO = OO.slice(0, null !== SO && void 0 !== SO ? SO : DO * MO));
      const HO = OO.split("\n");
      if (HO.length > DO && HO.splice(DO, HO.length - DO), !TO)
        for (let IO = 0; IO < HO.length; IO++) {
          const OO = HO[IO];
          OO.length > MO && (HO[IO] = OO.substring(0, MO), HO.length < DO && HO.splice(IO + 1, 0, OO.substring(MO)))
        }
      return HO.join("\n")
    }
  },
  42317: (OO, DO, MO) => {
    function TO(OO, DO) {
      return null === OO || null === DO ? OO === DO : OO[0] === DO[0] && OO[1] === DO[1] && OO[2] === DO[2]
    }

    function SO(OO) {
      return [OO[0] + .5, OO[1] + .5, OO[2] + .5]
    }
    MO.d(DO, {
      c: () => SO,
      e: () => TO
    })
  },
  42248: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO,
      e: () => uO
    });
    const TO = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      SO = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      HO = {
        files: {
          "chunk.ts": 'import { setTimeout } from "./timers"\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call when the chunk is loaded\n */\nexport function forceLoadChunk(x: number, y: number, z: number, onLoaded: () => void) {\n\tconst block = api.getBlock(x, y, z)\n\tif (block !== "Unloaded") {\n\t\tonLoaded()\n\t\treturn\n\t}\n\n\tsetTimeout(() => {\n\t\tforceLoadChunk(x, y, z, onLoaded)\n\t}, 100)\n}\n',
          "index.ts": 'import { handleTimers } from "./timers"\n\ntick = () => {\n\thandleTimers()\n}\n\nexport { setTimeout, setInterval, clearTimeout, clearInterval } from "./timers"\nexport type { TimeoutId, IntervalId } from "./timers"\nexport { forceLoadChunk } from "./chunk"\nexport { randomInt, shuffleArray, getRandomItem } from "./random"\n',
          "random.ts": "/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integer between min and max, inclusive.\n */\nexport function randomInt(min: number, max: number, includeMax: boolean = false): number {\n\treturn Math.floor(Math.random() * (max - min + (includeMax ? 1 : 0))) + min\n}\n\n/**\n * Shuffles an array in place.\n * @param array - The array to shuffle.\n * @returns The shuffled array.\n */\nexport function shuffleArray<T>(array: T[]): T[] {\n\tfor (let i = 0; i < array.length; i++) {\n\t\tconst j = randomInt(i, array.length)\n\t\t;[array[i], array[j]] = [array[j], array[i]]\n\t}\n\treturn array\n}\n\n/**\n * Gets a random item from an array.\n * @param array - The array to get a random item from.\n * @returns A random item from the array.\n */\nexport function getRandomItem<T extends readonly any[]>(array: T): T[number]\nexport function getRandomItem<T>(array: readonly T[] | T[]): T | undefined {\n\treturn array[randomInt(0, array.length)]\n}\n",
          "timers.ts": 'import { PlayerId } from "@bloxd"\n\ndeclare const __brand: unique symbol\ntype Branded<T, B> = T & { [__brand]: B }\nexport type TimeoutId = Branded<number, "TimeoutId">\nexport type IntervalId = Branded<number, "IntervalId">\n\nlet nextTimeoutId: number = 1\nlet nextIntervalId: number = 1\ntype Callback = {\n\tcallback: () => void\n\tcallAt: number\n\tinterval?: number\n\tplayerId?: PlayerId\n}\nconst timeouts: Record<TimeoutId, Callback> = {}\nconst intervals: Record<IntervalId, Callback> = {}\n\n/**\n * Registers a function to be called after a delay.\n * @param callback - The callback to call when the timeout expires\n * @param delay - The delay in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the timeout to. If the player leaves, this timeout will be cleared\n * @returns The timeout id\n */\nexport function setTimeout(callback: () => void, delay: number, playerId?: PlayerId): TimeoutId {\n\tconst id = nextTimeoutId++\n\ttimeouts[id] = { callback, callAt: api.now() + delay, playerId }\n\treturn id as TimeoutId\n}\n\n/**\n * Registers a function to be called repeatedly every interval.\n * @param callback - The callback to call when the interval expires\n * @param interval - The interval in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the interval to. If the player leaves, this interval will be stopped\n * @returns The interval id\n */\nexport function setInterval(callback: () => void, interval: number, playerId?: PlayerId): IntervalId {\n\tconst id = nextIntervalId++\n\tintervals[id] = { callback, callAt: api.now() + interval, interval, playerId }\n\treturn id as IntervalId\n}\n\n/**\n * Clears a timeout.\n * @param id - The id of the timeout to clear\n */\nexport function clearTimeout(id: TimeoutId) {\n\tdelete timeouts[id]\n}\n\n/**\n * Clears an interval.\n * @param id - The id of the interval to clear\n */\nexport function clearInterval(id: IntervalId) {\n\tdelete intervals[id]\n}\n\nexport function handleTimers() {\n\tconst now = api.now()\n\tfor (const timeoutId in timeouts) {\n\t\tconst callback = timeouts[timeoutId]\n\t\tif (callback.callAt <= now) {\n\t\t\tif (!callback.playerId || api.checkValid(callback.playerId)) {\n\t\t\t\ttry {\n\t\t\t\t\tcallback.callback()\n\t\t\t\t} catch (e) {\n\t\t\t\t\tapi.log(`Error in timeout callback ${timeoutId}: ${e}`)\n\t\t\t\t}\n\t\t\t}\n\t\t\tdelete timeouts[timeoutId]\n\t\t}\n\t}\n\tfor (const intervalId in intervals) {\n\t\tconst callback = intervals[intervalId]\n\t\tif (callback.callAt <= now) {\n\t\t\tif (callback.playerId && !api.checkValid(callback.playerId)) {\n\t\t\t\tdelete intervals[intervalId]\n\t\t\t\tcontinue\n\t\t\t}\n\n\t\t\ttry {\n\t\t\t\tcallback.callback()\n\t\t\t} catch (e) {\n\t\t\t\tapi.log(`Error in interval callback ${intervalId}: ${e}`)\n\t\t\t}\n\t\t\tcallback.callAt += callback.interval\n\t\t}\n\t}\n}\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearInterval: () => clearInterval,\n  clearTimeout: () => clearTimeout,\n  forceLoadChunk: () => forceLoadChunk,\n  getRandomItem: () => getRandomItem,\n  randomInt: () => randomInt,\n  setInterval: () => setInterval,\n  setTimeout: () => setTimeout,\n  shuffleArray: () => shuffleArray\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:timers.ts\nvar nextTimeoutId = 1;\nvar nextIntervalId = 1;\nvar timeouts = {};\nvar intervals = {};\nfunction setTimeout(callback, delay, playerId) {\n  const id = nextTimeoutId++;\n  timeouts[id] = { callback, callAt: api.now() + delay, playerId };\n  return id;\n}\nfunction setInterval(callback, interval, playerId) {\n  const id = nextIntervalId++;\n  intervals[id] = { callback, callAt: api.now() + interval, interval, playerId };\n  return id;\n}\nfunction clearTimeout(id) {\n  delete timeouts[id];\n}\nfunction clearInterval(id) {\n  delete intervals[id];\n}\nfunction handleTimers() {\n  const now = api.now();\n  for (const timeoutId in timeouts) {\n    const callback = timeouts[timeoutId];\n    if (callback.callAt <= now) {\n      if (!callback.playerId || api.checkValid(callback.playerId)) {\n        try {\n          callback.callback();\n        } catch (e) {\n          api.log(`Error in timeout callback ${timeoutId}: ${e}`);\n        }\n      }\n      delete timeouts[timeoutId];\n    }\n  }\n  for (const intervalId in intervals) {\n    const callback = intervals[intervalId];\n    if (callback.callAt <= now) {\n      if (callback.playerId && !api.checkValid(callback.playerId)) {\n        delete intervals[intervalId];\n        continue;\n      }\n      try {\n        callback.callback();\n      } catch (e) {\n        api.log(`Error in interval callback ${intervalId}: ${e}`);\n      }\n      callback.callAt += callback.interval;\n    }\n  }\n}\n\n// world-code-plugin:chunk.ts\nfunction forceLoadChunk(x, y, z, onLoaded) {\n  const block = api.getBlock(x, y, z);\n  if (block !== "Unloaded") {\n    onLoaded();\n    return;\n  }\n  setTimeout(() => {\n    forceLoadChunk(x, y, z, onLoaded);\n  }, 100);\n}\n\n// world-code-plugin:random.ts\nfunction randomInt(min, max, includeMax = false) {\n  return Math.floor(Math.random() * (max - min + (includeMax ? 1 : 0))) + min;\n}\nfunction shuffleArray(array) {\n  for (let i = 0; i < array.length; i++) {\n    const j = randomInt(i, array.length);\n    [array[i], array[j]] = [array[j], array[i]];\n  }\n  return array;\n}\nfunction getRandomItem(array) {\n  return array[randomInt(0, array.length)];\n}\n\n// world-code-plugin:index.ts\ntick = () => {\n  handleTimers();\n};\n',
        types: 'import { PlayerId } from \'@bloxd\';\n\ndeclare const __brand: unique symbol;\ntype Branded<T, B> = T & {\n    [__brand]: B;\n};\ntype TimeoutId = Branded<number, "TimeoutId">;\ntype IntervalId = Branded<number, "IntervalId">;\n/**\n * Registers a function to be called after a delay.\n * @param callback - The callback to call when the timeout expires\n * @param delay - The delay in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the timeout to. If the player leaves, this timeout will be cleared\n * @returns The timeout id\n */\ndeclare function setTimeout(callback: () => void, delay: number, playerId?: PlayerId): TimeoutId;\n/**\n * Registers a function to be called repeatedly every interval.\n * @param callback - The callback to call when the interval expires\n * @param interval - The interval in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the interval to. If the player leaves, this interval will be stopped\n * @returns The interval id\n */\ndeclare function setInterval(callback: () => void, interval: number, playerId?: PlayerId): IntervalId;\n/**\n * Clears a timeout.\n * @param id - The id of the timeout to clear\n */\ndeclare function clearTimeout(id: TimeoutId): void;\n/**\n * Clears an interval.\n * @param id - The id of the interval to clear\n */\ndeclare function clearInterval(id: IntervalId): void;\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call when the chunk is loaded\n */\ndeclare function forceLoadChunk(x: number, y: number, z: number, onLoaded: () => void): void;\n\n/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integer between min and max, inclusive.\n */\ndeclare function randomInt(min: number, max: number, includeMax?: boolean): number;\n/**\n * Shuffles an array in place.\n * @param array - The array to shuffle.\n * @returns The shuffled array.\n */\ndeclare function shuffleArray<T>(array: T[]): T[];\n/**\n * Gets a random item from an array.\n * @param array - The array to get a random item from.\n * @returns A random item from the array.\n */\ndeclare function getRandomItem<T extends readonly any[]>(array: T): T[number];\n\nexport { clearInterval, clearTimeout, forceLoadChunk, getRandomItem, randomInt, setInterval, setTimeout, shuffleArray };\nexport type { IntervalId, TimeoutId };\n'
      },
      IO = {
        files: {
          "MapVoter.ts": 'import { PlayerId } from "@bloxd"\nimport { BaseMapInfo, BaseTeamInfo } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { shuffleArray, getRandomItem, setTimeout } from "@plugins/helpers"\n\nconst MAP_VOTING_CATEGORY = "__SBG_MAP_VOTING__"\nconst MAP_VOTING_ITEM_PREFIX = "__SBG_MAP_"\n\nconst MAP_OPTION_COUNT = 4\n\nexport class MapVoter<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n\tprivate possibleMapOptions: MapInfo[] = []\n\tprivate mapVotes: Record<PlayerId, MapInfo["name"]> = {}\n\tprivate mapVotingActive: boolean = false\n\n\tconstructor(\n\t\treadonly maps: readonly MapInfo[],\n\t\treadonly players: Record<PlayerId, SessionBasedPlayer<TeamInfo, MapInfo>>,\n\t) {}\n\n\tcreateMapVoting(): void {\n\t\tif (this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.mapVotingActive = true\n\t\tapi.configureShopCategory(MAP_VOTING_CATEGORY, {\n\t\t\tcustomTitle: "Map Voting",\n\t\t\tsortPriority: 0.5,\n\t\t})\n\n\t\t// Delete previous map options\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`)\n\t\t}\n\n\t\tconst possibleOptions = this.maps.slice()\n\t\tshuffleArray(possibleOptions)\n\t\tthis.possibleMapOptions = possibleOptions.slice(0, MAP_OPTION_COUNT)\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.createShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\timage: map.icon,\n\t\t\t\tcustomTitle: map.name,\n\t\t\t\tcanBuy: true,\n\t\t\t\tbuyButtonText: "Votes: 0",\n\t\t\t})\n\t\t}\n\n\t\tsetTimeout(() => {\n\t\t\tfor (const playerId in this.players) {\n\t\t\t\tapi.openShop(playerId, false, MAP_VOTING_CATEGORY)\n\t\t\t}\n\t\t}, 100)\n\t}\n\n\tonMapVote(playerId: PlayerId, categoryKey: string, shopItemKey: string) {\n\t\tif (categoryKey !== MAP_VOTING_CATEGORY) {\n\t\t\treturn\n\t\t}\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tif (!shopItemKey.startsWith(MAP_VOTING_ITEM_PREFIX)) {\n\t\t\treturn\n\t\t}\n\t\tconst mapName = shopItemKey.replace(MAP_VOTING_ITEM_PREFIX, "")\n\t\tif (\n\t\t\t!this.possibleMapOptions.some((map) => {\n\t\t\t\treturn map.name === mapName\n\t\t\t})\n\t\t) {\n\t\t\treturn\n\t\t}\n\t\tconst hadVotedBefore = !!this.mapVotes[playerId]\n\t\tthis.mapVotes[playerId] = mapName\n\t\tthis.updateMapVotingForPlayer(playerId)\n\t\tthis.updateMapCountsForEveryone()\n\t\tif (!hadVotedBefore) {\n\t\t\tapi.openShop(playerId, true)\n\t\t}\n\t}\n\n\tonPlayerJoin(playerId: PlayerId) {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.updateMapVotingForPlayer(playerId)\n\t\tsetTimeout(\n\t\t\t() => {\n\t\t\t\tapi.openShop(playerId, false, MAP_VOTING_CATEGORY)\n\t\t\t},\n\t\t\t100,\n\t\t\tplayerId,\n\t\t)\n\t}\n\n\tonPlayerLeave(playerId: PlayerId) {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tdelete this.mapVotes[playerId]\n\t\tthis.updateMapCountsForEveryone()\n\t}\n\n\tprivate updateMapCountsForEveryone() {\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tconst votes = Object.values(this.mapVotes).filter((v) => {\n\t\t\t\treturn v === map.name\n\t\t\t}).length\n\t\t\tapi.updateShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\tbuyButtonText: `Votes: ${votes}`,\n\t\t\t})\n\t\t}\n\t}\n\tprivate updateMapVotingForPlayer(playerId: PlayerId) {\n\t\tapi.configureShopCategoryForPlayer(playerId, MAP_VOTING_CATEGORY, {\n\t\t\tredDot: !this.mapVotes[playerId],\n\t\t})\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.updateShopItemForPlayer(playerId, MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\tcanBuy: this.mapVotes[playerId] !== map.name,\n\t\t\t\tisSelected: this.mapVotes[playerId] === map.name,\n\t\t\t})\n\t\t}\n\t}\n\n\tendMapVoting() {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.mapVotingActive = false\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`)\n\t\t}\n\t\tthis.possibleMapOptions = []\n\t\tthis.mapVotes = {}\n\t}\n\n\tchooseMap(): MapInfo {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn null\n\t\t}\n\t\tconst votedPlayers = Object.keys(this.mapVotes)\n\t\tif (votedPlayers.length === 0) {\n\t\t\treturn getRandomItem(this.possibleMapOptions)\n\t\t}\n\n\t\tconst randomPlayer = getRandomItem(votedPlayers)\n\t\tconst choice = this.mapVotes[randomPlayer]\n\t\treturn this.maps.find((map) => {\n\t\t\treturn map.name === choice\n\t\t})\n\t}\n}\n',
          "SessionBasedGame.ts": 'import { BaseTeamInfo, BaseMapInfo, SessionBasedGameSetupOptions, MapSource } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { BlockName, CustomTextStyling, PlayerId, Pos } from "@bloxd"\nimport { style, getDimensions, getLowHigh, displayMs, getSourceRect } from "./helpers"\nimport { forceLoadChunk, setInterval, setTimeout, shuffleArray, getRandomItem } from "@plugins/helpers"\nimport { MapVoter } from "./MapVoter"\n\nexport class SessionBasedGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> {\n\tgamePhase: "beforeGame" | "inGame" | "gameFinished" = "beforeGame"\n\tprivate startingRound = false\n\tprivate players: Record<PlayerId, Player> = {}\n\tmap: MapInfo | null = null\n\tprivate gameStartTime: number = 0\n\tprivate startGameAt: number = Infinity\n\tprivate endGameAt: number = Infinity\n\tprivate mapVoter: MapVoter<TeamInfo, MapInfo>\n\t/** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n\tprivate mapLoadGeneration = 0\n\n\tmessageColours = {\n\t\terror: "#ff0000",\n\t\tsuccess: "#00ff00",\n\t\tinfo: "#ffffff",\n\t}\n\n\tprivate get playersForFullLobby() {\n\t\treturn this.gameOptions.teams.reduce((a, b) => {\n\t\t\treturn a + b.maxPlayers\n\t\t}, 0)\n\t}\n\n\tprivate get playerCount() {\n\t\treturn Object.keys(this.players).length\n\t}\n\n\tconstructor(readonly gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>) {\n\t\tthis.mapVoter = new MapVoter(this.gameOptions.maps, this.players)\n\t\tthis.resetGame(false)\n\t\tsetInterval(() => {\n\t\t\tthis.sendRightInfoText()\n\t\t}, 1000)\n\t}\n\n\t/**\n\t * Gets the player object for a given player ID.\n\t * @param playerId The player ID to get the player for\n\t */\n\tgetPlayer(playerId: PlayerId) {\n\t\treturn this.players[playerId]\n\t}\n\n\t/**\n\t * Gets all the players in the game, including spectators.\n\t * @returns An iterator of all the players in the game.\n\t */\n\t*getPlayers(): Generator<Player> {\n\t\tfor (const playerId in this.players) {\n\t\t\tyield this.players[playerId]\n\t\t}\n\t}\n\n\tgetStartingInText(): string | CustomTextStyling {\n\t\tif (this.gamePhase !== "beforeGame") {\n\t\t\treturn []\n\t\t}\n\t\tconst timeLeft = this.startGameAt - api.now()\n\t\tif (timeLeft < 0) {\n\t\t\treturn []\n\t\t}\n\t\treturn [\n\t\t\t...style({ translationKey: "sessionBasedGame:startingIn" }, this.messageColours.info),\n\t\t\t" ",\n\t\t\t...style(`${displayMs(timeLeft)}`, timeLeft < 10_000 ? this.messageColours.success : this.messageColours.info),\n\t\t]\n\t}\n\t/**\n\t * Gives all players coloured armour based on their team name. Spectators will get black armour.\n\t * If their team name is not a valid colour, they will be skipped.\n\t */\n\tgiveColouredArmourToEveryone() {\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tconst prefix = player.team ? player.team.name : "Black"\n\t\t\ttry {\n\t\t\t\tapi.setItemSlot(playerId, 46, `${prefix} Wood Helmet`)\n\t\t\t\tapi.setItemSlot(playerId, 47, `${prefix} Wood Chestplate`)\n\t\t\t\tapi.setItemSlot(playerId, 48, `${prefix} Wood Gauntlets`)\n\t\t\t\tapi.setItemSlot(playerId, 49, `${prefix} Wood Leggings`)\n\t\t\t\tapi.setItemSlot(playerId, 50, `${prefix} Wood Boots`)\n\t\t\t} catch (e) {\n\t\t\t\tapi.log(`Error giving coloured armour to player ${playerId}: ${e}`)\n\t\t\t}\n\t\t}\n\t}\n\n\tonPlayerJoin(playerId: PlayerId) {\n\t\tthis.players[playerId] = new this.gameOptions.playerConstructor(playerId, this)\n\t\tthis.mapVoter.onPlayerJoin(playerId)\n\t\tthis.updateTimeTillStart()\n\t}\n\n\tonPlayerLeave(playerId: PlayerId) {\n\t\tif (!this.players[playerId]) {\n\t\t\treturn\n\t\t}\n\t\tif (this.gamePhase === "beforeGame") {\n\t\t\tconst requestedTeam = this.players[playerId].requestedTeam\n\t\t\tif (requestedTeam) {\n\t\t\t\tthis.placeTeamPad(requestedTeam.name, false)\n\t\t\t}\n\t\t}\n\t\tdelete this.players[playerId]\n\t\tthis.checkWin()\n\t\tthis.mapVoter.onPlayerLeave(playerId)\n\t}\n\n\tonPlayerDie(playerId: PlayerId) {\n\t\tthis.checkWin()\n\t}\n\n\tcheckWin() {\n\t\tif (this.gamePhase !== "inGame") {\n\t\t\treturn\n\t\t}\n\t\tconst teamsAlive = this.getTeamsAlive()\n\t\tif (teamsAlive.length === 1) {\n\t\t\tthis.makeTeamWin(teamsAlive[0])\n\t\t}\n\t}\n\n\tonPlayerChat(playerId: PlayerId, message: string) {\n\t\treturn this.players[playerId].onMessage()\n\t}\n\n\tonPlayerBoughtShopItem(playerId: PlayerId, categoryKey: string, itemKey: string) {\n\t\tthis.mapVoter.onMapVote(playerId, categoryKey, itemKey)\n\t}\n\n\t/**\n\t * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n\t * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n\t */\n\tonPlayerDamagingMob(playerId: PlayerId): "preventDamage" | undefined {\n\t\tif (this.gamePhase !== "beforeGame" && this.players[playerId]?.isSpectating) {\n\t\t\treturn "preventDamage"\n\t\t}\n\t\treturn undefined\n\t}\n\n\ttick() {\n\t\tthis.checkGameTransition()\n\t}\n\n\tprivate getTeamsAlive() {\n\t\tconst teamsAlive: TeamInfo[] = []\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.team && !teamsAlive.includes(player.team)) {\n\t\t\t\tteamsAlive.push(player.team)\n\t\t\t}\n\t\t}\n\t\treturn teamsAlive\n\t}\n\n\tprivate updateTimeTillStart() {\n\t\tif (this.gamePhase === "beforeGame" && this.playerCount >= this.playersForFullLobby) {\n\t\t\tthis.setStartGame(this.gameOptions.fullLobbyStartInSecs)\n\t\t}\n\t}\n\n\tprivate setStartGame(startInSecs: number) {\n\t\tconst newStartAt = api.now() + startInSecs * 1000\n\t\tthis.startGameAt = Math.min(this.startGameAt, newStartAt)\n\t\tapi.broadcastMessage(style(`Starting in ${startInSecs}s...`, this.messageColours.info))\n\t}\n\n\tprivate checkGameTransition() {\n\t\tif (this.gamePhase === "beforeGame") {\n\t\t\tconst timeLeft = this.startGameAt - api.now()\n\t\t\tif (timeLeft < 0) {\n\t\t\t\tif (this.playerCount < 2) {\n\t\t\t\t\tapi.broadcastMessage(style("Not enough players to start game", this.messageColours.error))\n\t\t\t\t\tthis.startGameAt = Infinity\n\t\t\t\t\tthis.setStartGame(this.gameOptions.emptyLobbyStartInSecs)\n\t\t\t\t} else {\n\t\t\t\t\tthis.startGame()\n\t\t\t\t}\n\t\t\t\treturn\n\t\t\t} else if (timeLeft < 5_000) {\n\t\t\t\tconst secsLeft = Math.ceil(timeLeft / 1000)\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", style(`Game starts in ${secsLeft} seconds`, this.messageColours.info))\n\t\t\t\t}\n\t\t\t} else {\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", [])\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tif (this.gamePhase === "gameFinished") {\n\t\t\tconst timeLeft = this.endGameAt - api.now()\n\t\t\tif (timeLeft < 0) {\n\t\t\t\tthis.resetGame(true)\n\t\t\t} else if (timeLeft < 5_000) {\n\t\t\t\tconst secsLeft = Math.ceil(timeLeft / 1000)\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", style(`Game ends in ${secsLeft} seconds`, this.messageColours.info))\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate sendRightInfoText() {\n\t\tfor (const playerId in this.players) {\n\t\t\tconst rightInfoText = this.gameOptions.getRightInfoText(this.players[playerId])\n\t\t\tif (rightInfoText) {\n\t\t\t\tapi.setClientOption(playerId, "RightInfoText", rightInfoText)\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate loadMap(source: MapSource) {\n\t\tconst rect = getSourceRect(source)\n\t\tconst mapDimensions = getDimensions(rect)\n\t\tconst { low: mapLow } = getLowHigh(rect)\n\n\t\tconst { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tconst generation = ++this.mapLoadGeneration\n\t\tconst isCurrent = () => {\n\t\t\treturn generation === this.mapLoadGeneration\n\t\t}\n\n\t\tfor (let x = 0; x < mapDimensions.l; x += 32) {\n\t\t\tfor (let y = 0; y < mapDimensions.w; y += 32) {\n\t\t\t\tfor (let z = 0; z < mapDimensions.h; z += 32) {\n\t\t\t\t\tconst mapChunkPos: Pos = [mapLow[0] + x, mapLow[1] + y, mapLow[2] + z]\n\t\t\t\t\tconst playAreaChunkPos: Pos = [playAreaLow[0] + x, playAreaLow[1] + y, playAreaLow[2] + z]\n\n\t\t\t\t\tif (source.schematic !== undefined) {\n\t\t\t\t\t\tapi.setChunkAsSchematic(source.schematic, mapChunkPos, playAreaChunkPos)\n\t\t\t\t\t} else {\n\t\t\t\t\t\tforceLoadChunk(mapChunkPos[0], mapChunkPos[1], mapChunkPos[2], () => {\n\t\t\t\t\t\t\tif (isCurrent()) {\n\t\t\t\t\t\t\t\tapi.copyChunk(mapChunkPos, playAreaChunkPos)\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t})\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\n\t\t// Replace the rest of the play area with air\n\t\tconst mapEnd: Pos = [playAreaLow[0] + mapDimensions.l, playAreaLow[1] + mapDimensions.w, playAreaLow[2] + mapDimensions.h]\n\t\tclearPlayAreaOutsideSource(playAreaLow, playAreaHigh, mapEnd, isCurrent)\n\t}\n\n\tprivate startGame() {\n\t\tapi.setMaxPlayers(1, this.playersForFullLobby + this.gameOptions.maxSpectators)\n\n\t\tthis.assignTeams()\n\n\t\tthis.map = null\n\t\tif (this.gameOptions.mapVotingEnabled) {\n\t\t\tthis.map = this.mapVoter.chooseMap()\n\t\t\tthis.mapVoter.endMapVoting()\n\t\t}\n\n\t\tif (!this.map) {\n\t\t\tthis.map = getRandomItem(this.gameOptions.maps)\n\t\t}\n\n\t\t// finally: a throw here leaves the game in beforeGame, and a startingRound stuck true\n\t\t// would fade every player in the lobby it resets to\n\t\tthis.startingRound = true\n\t\ttry {\n\t\t\tfor (const playerId in this.players) {\n\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", [])\n\t\t\t\tif (this.players[playerId].team) {\n\t\t\t\t\tthis.players[playerId].startPlaying()\n\t\t\t\t} else {\n\t\t\t\t\tthis.players[playerId].startSpectating()\n\t\t\t\t}\n\t\t\t}\n\n\t\t\tthis.loadMap(this.map.source)\n\n\t\t\tthis.gameStartTime = api.now()\n\t\t\tthis.gamePhase = "inGame"\n\t\t} finally {\n\t\t\tthis.startingRound = false\n\t\t}\n\t\tthis.gameOptions.onStart()\n\t}\n\n\t/**\n\t * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n\t * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n\t * along the way need fading too.\n\t */\n\tspectatorsAreFaded(): boolean {\n\t\treturn this.startingRound || this.gamePhase === "inGame"\n\t}\n\n\tprivate assignTeams() {\n\t\tconst teamCounts = Object.fromEntries(\n\t\t\tthis.gameOptions.teams.map((team) => {\n\t\t\t\treturn [team.name, 0]\n\t\t\t}),\n\t\t) as Record<string, number>\n\t\tconst requestedPlayers: PlayerId[] = []\n\t\tconst unrequestedPlayers: PlayerId[] = []\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam) {\n\t\t\t\trequestedPlayers.push(playerId)\n\t\t\t} else {\n\t\t\t\tunrequestedPlayers.push(playerId)\n\t\t\t}\n\t\t}\n\t\tshuffleArray(unrequestedPlayers)\n\t\tconst playerIds = [...requestedPlayers, ...unrequestedPlayers]\n\t\tfor (const playerId of playerIds) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam) {\n\t\t\t\tplayer.team = player.requestedTeam\n\t\t\t\tteamCounts[player.requestedTeam.name]++\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tlet smallestTeamPlayers = Infinity\n\t\t\tlet smallestTeam: TeamInfo | null = null\n\t\t\tfor (const team of this.gameOptions.teams) {\n\t\t\t\tconst numOnTeam = teamCounts[team.name]\n\t\t\t\tif (numOnTeam < smallestTeamPlayers && numOnTeam < team.maxPlayers) {\n\t\t\t\t\tsmallestTeamPlayers = numOnTeam\n\t\t\t\t\tsmallestTeam = team\n\t\t\t\t}\n\t\t\t}\n\t\t\tif (smallestTeam === null) {\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tthis.players[playerId].team = smallestTeam\n\t\t\tteamCounts[smallestTeam.name]++\n\t\t}\n\t}\n\n\t/**\n\t * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n\t * Automatically called when there is only one team left.\n\t * @param winningTeam - The team object that won the game.\n\t */\n\tmakeTeamWin(winningTeam: TeamInfo | null) {\n\t\tif (this.gamePhase !== "inGame") {\n\t\t\treturn\n\t\t}\n\t\tthis.gamePhase = "gameFinished"\n\t\tthis.gameOptions.onFinish(winningTeam)\n\t\tthis.endGameAt = api.now() + this.gameOptions.gameResetInSecs * 1000\n\t}\n\n\tprivate resetGame(restart: boolean) {\n\t\tthis.gamePhase = "beforeGame"\n\t\tthis.startGameAt = Infinity\n\t\tthis.endGameAt = Infinity\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tplayer.startSpectating()\n\t\t\tplayer.requestedTeam = null\n\t\t\tif (restart) {\n\t\t\t\tapi.killLifeform(playerId)\n\t\t\t}\n\t\t}\n\t\tapi.setMaxPlayers(this.playersForFullLobby, this.playersForFullLobby + this.gameOptions.maxSpectators)\n\t\tthis.loadMap(this.gameOptions.lobby.source)\n\t\tif (this.gameOptions.lobby.teamPads) {\n\t\t\tthis.placeTeamPads()\n\t\t}\n\t\tthis.setStartGame(this.gameOptions.emptyLobbyStartInSecs)\n\t\tif (this.gameOptions.mapVotingEnabled) {\n\t\t\tthis.mapVoter.createMapVoting()\n\t\t}\n\t}\n\n\tonBlockStandStart(playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) {\n\t\tif (!this.gameOptions.lobby.teamPads) {\n\t\t\treturn\n\t\t}\n\t\tif (this.gamePhase !== "beforeGame") {\n\t\t\treturn\n\t\t}\n\t\tconst player = this.players[playerId]\n\t\tlet team: TeamInfo | null = null\n\t\tconst { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tfor (const teamPadName in this.gameOptions.lobby.teamPads) {\n\t\t\tconst teamPadInfo = this.gameOptions.lobby.teamPads[teamPadName]\n\t\t\tconst { low: rectLow, high: rectHigh } = getLowHigh(teamPadInfo.rect)\n\t\t\trectLow[0] += playAreaLow[0]\n\t\t\trectLow[1] += playAreaLow[1]\n\t\t\trectLow[2] += playAreaLow[2]\n\t\t\trectHigh[0] += playAreaLow[0]\n\t\t\trectHigh[1] += playAreaLow[1]\n\t\t\trectHigh[2] += playAreaLow[2]\n\t\t\tif (api.isInsideRect([x, y, z], rectLow, rectHigh)) {\n\t\t\t\tteam = this.gameOptions.teams.find((team) => {\n\t\t\t\t\treturn team.name === teamPadName\n\t\t\t\t})\n\t\t\t\tbreak\n\t\t\t}\n\t\t}\n\t\tif (!team) {\n\t\t\treturn\n\t\t}\n\n\t\tconst oldTeam = player.requestedTeam\n\t\tif (oldTeam === team) {\n\t\t\treturn\n\t\t}\n\n\t\tlet requestCount = 0\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam === team) {\n\t\t\t\trequestCount++\n\t\t\t}\n\t\t}\n\n\t\tif (player.qTextId) {\n\t\t\tapi.removeFromQueue(player.qTextId)\n\t\t}\n\t\tif (requestCount >= team.maxPlayers) {\n\t\t\tif (player.requestedTeam !== team) {\n\t\t\t\tplayer.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team is full`, this.messageColours.error), 1000)\n\t\t\t}\n\t\t\t// Unneeded, but nice sanity check\n\t\t\tthis.placeTeamPad(team.name, true)\n\t\t\treturn\n\t\t}\n\n\t\tplayer.requestedTeam = team\n\n\t\tplayer.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team selected`, this.messageColours.success), 1000)\n\t\tif (oldTeam !== team) {\n\t\t\tif (oldTeam) {\n\t\t\t\tthis.placeTeamPad(oldTeam.name, false)\n\t\t\t}\n\t\t\tconst isFull = requestCount + 1 >= team.maxPlayers\n\t\t\tthis.placeTeamPad(team.name, isFull)\n\t\t}\n\t}\n\n\tprivate placeTeamPad(teamName: string, full: boolean) {\n\t\tconst { low: playAreaLow } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tconst { rect, emptyBlock, fullBlock } = this.gameOptions.lobby.teamPads[teamName]\n\t\t// Only force load the first chunk - assumes the rest of the chunk is already loaded\n\t\tconst { low: rectLow, high: rectHigh } = getLowHigh(rect)\n\t\tfor (let x = rectLow[0] + playAreaLow[0]; x <= rectHigh[0] + playAreaLow[0]; x += 32) {\n\t\t\tfor (let y = rectLow[1] + playAreaLow[1]; y <= rectHigh[1] + playAreaLow[1]; y += 32) {\n\t\t\t\tfor (let z = rectLow[2] + playAreaLow[2]; z <= rectHigh[2] + playAreaLow[2]; z += 32) {\n\t\t\t\t\tforceLoadChunk(x, y, z, () => {\n\t\t\t\t\t\tconst endX = Math.min(x + 31, rectHigh[0] + playAreaLow[0])\n\t\t\t\t\t\tconst endY = Math.min(y + 31, rectHigh[1] + playAreaLow[1])\n\t\t\t\t\t\tconst endZ = Math.min(z + 31, rectHigh[2] + playAreaLow[2])\n\t\t\t\t\t\tfillBox([x, y, z], [endX, endY, endZ], full ? fullBlock : emptyBlock)\n\t\t\t\t\t})\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate placeTeamPads() {\n\t\tfor (const teamName in this.gameOptions.lobby.teamPads) {\n\t\t\tthis.placeTeamPad(teamName, false)\n\t\t}\n\t}\n}\n\n/**\n * Empties the play area outside the pasted source\'s [low, sourceHigh): every chunk of the chunk-aligned [low, high), and the\n * far faces at high, which players may build on too (setCanChangeBlockRect is inclusive). Clears one such chunk block by\n * block and copies it over the rest, as filling every leftover chunk that way could pass World Code\'s init time limit.\n */\nfunction clearPlayAreaOutsideSource(low: Pos, high: Pos, sourceHigh: Pos, isCurrent: () => boolean) {\n\tif (!(low[0] < high[0] && low[1] < high[1] && low[2] < high[2])) {\n\t\treturn\n\t}\n\tfillBox([high[0], low[1], low[2]], [high[0], high[1], high[2]], "Air")\n\tfillBox([low[0], high[1], low[2]], [high[0] - 1, high[1], high[2]], "Air")\n\tfillBox([low[0], low[1], high[2]], [high[0] - 1, high[1] - 1, high[2]], "Air")\n\n\tconst chunks: Pos[] = []\n\tfor (let x = low[0]; x < high[0]; x += 32) {\n\t\tfor (let y = low[1]; y < high[1]; y += 32) {\n\t\t\tfor (let z = low[2]; z < high[2]; z += 32) {\n\t\t\t\tif (x < sourceHigh[0] && y < sourceHigh[1] && z < sourceHigh[2]) {\n\t\t\t\t\tcontinue\n\t\t\t\t}\n\t\t\t\tchunks.push([x, y, z])\n\t\t\t}\n\t\t}\n\t}\n\tif (chunks.length === 0) {\n\t\treturn\n\t}\n\tconst clear = () => {\n\t\tif (!isCurrent()) {\n\t\t\treturn\n\t\t}\n\t\t// copyChunk skips an unloaded source: clear a loaded chunk, or wait for one (copying into an unloaded chunk works)\n\t\tconst emptyChunk = chunks.find((chunk) => {\n\t\t\treturn api.getBlock(chunk[0], chunk[1], chunk[2]) !== "Unloaded"\n\t\t})\n\t\tif (!emptyChunk) {\n\t\t\tsetTimeout(clear, 100)\n\t\t\treturn\n\t\t}\n\t\tfillBox(emptyChunk, [emptyChunk[0] + 31, emptyChunk[1] + 31, emptyChunk[2] + 31], "Air")\n\t\tfor (const chunk of chunks) {\n\t\t\tif (chunk !== emptyChunk) {\n\t\t\t\tapi.copyChunk(emptyChunk, chunk)\n\t\t\t}\n\t\t}\n\t}\n\tclear()\n}\n\nfunction fillBox(pos1: Pos, pos2: Pos, block: BlockName) {\n\t// api.setBlockRect caps at 360 blocks; slice along Z, then Y, then X so each call stays under the cap.\n\tconst maxRectVol = 360\n\tconst {\n\t\tlow: [x1, y1, z1],\n\t\thigh: [x2, y2, z2],\n\t} = getLowHigh([pos1, pos2])\n\tconst zSizeFull = z2 - z1 + 1\n\tconst zStep = Math.min(zSizeFull, maxRectVol)\n\tfor (let z = z1; z <= z2; z += zStep) {\n\t\tconst zEnd = Math.min(z2, z + zStep - 1)\n\t\tconst zSize = zEnd - z + 1\n\t\tconst yStep = Math.max(1, Math.floor(maxRectVol / zSize))\n\t\tfor (let y = y1; y <= y2; y += yStep) {\n\t\t\tconst yEnd = Math.min(y2, y + yStep - 1)\n\t\t\tconst yz = (yEnd - y + 1) * zSize\n\t\t\tconst xStep = Math.max(1, Math.floor(maxRectVol / yz))\n\t\t\tfor (let x = x1; x <= x2; x += xStep) {\n\t\t\t\tconst xEnd = Math.min(x2, x + xStep - 1)\n\t\t\t\tapi.setBlockRect([x, y, z], [xEnd, yEnd, zEnd], block)\n\t\t\t}\n\t\t}\n\t}\n}\n',
          "SessionBasedPlayer.ts": 'import { BaseTeamInfo, BaseMapInfo } from "./types"\nimport { ChatTags, PlayerId, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedGame } from "./SessionBasedGame"\nimport { style, getLowHigh } from "./helpers"\n\n/** Opacity a spectator renders at. Only other spectators can see them, and themselves in third person. */\nexport const SPECTATOR_OPACITY = 0.5\n\nexport class SessionBasedPlayer<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n\tisSpectating = true\n\tteam: TeamInfo | null = null\n\trequestedTeam: TeamInfo | null = null\n\tqTextId: string | null = null\n\n\tconstructor(\n\t\treadonly playerId: PlayerId,\n\t\treadonly game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>,\n\t) {\n\t\tapi.setPlayerGamemode(this.playerId, "survival")\n\t\tthis.startSpectating()\n\t\tthis.spawn()\n\t}\n\n\tprivate spawn() {\n\t\tconst spawnPosition = this.onRespawnRequest()\n\t\tif (spawnPosition) {\n\t\t\tapi.setPosition(this.playerId, spawnPosition)\n\t\t}\n\t}\n\n\t/**\n\t * Sets the player as playing the game, setting their health, shields, and other settings.\n\t * Automatically called at the start of a game for players assigned to a team.\n\t */\n\tstartPlaying() {\n\t\tthis.isSpectating = false\n\t\tconst maxHealth = api.getClientOption(this.playerId, "maxHealth")\n\t\tapi.setHealth(this.playerId, maxHealth)\n\t\tif (api.getHealth(this.playerId) !== null) {\n\t\t\tapi.setShieldAmount(this.playerId, api.getClientOption(this.playerId, "initialShield"))\n\t\t}\n\t\tapi.setClientOptions(this.playerId, {\n\t\t\tinitialHealth: maxHealth,\n\t\t\tcreative: false,\n\t\t\tcanAltAction: true,\n\t\t\tcanChange: false,\n\t\t\tuseFullInventory: true,\n\t\t\tcantBreakError: "",\n\t\t\tcantBuildError: [{ str: { translationKey: "general:cantBuildHere" } }],\n\t\t\tcanPickUpItems: true,\n\t\t\tautoRespawn: true,\n\t\t\tsecsToRespawn: 5,\n\t\t\trespawnButtonText: "sessionBasedGame:spectate",\n\t\t\tusePlayAgainButton: true,\n\t\t})\n\t\tthis.updateOtherEntitySettings(false)\n\t\tapi.setCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect)\n\n\t\tif (this.team) {\n\t\t\tapi.setTargetedPlayerSettingForEveryone(this.playerId, "killfeedColour", this.team.colour, true)\n\t\t\tapi.setTargetedPlayerSettingForEveryone(this.playerId, "colorInLobbyLeaderboard", this.team.colour, true)\n\t\t}\n\n\t\tthis.spawn()\n\t}\n\n\t/**\n\t * Sets the player as spectating the game, resetting their health, shields, and other settings.\n\t * Automatically called at the start of a game for players not assigned to a team.\n\t * Call this function to turn a player into a spectator (for example, once they die).\n\t */\n\tstartSpectating() {\n\t\tthis.isSpectating = true\n\t\tthis.team = null\n\t\tconst isBeforeGame = this.game.gamePhase === "beforeGame"\n\t\tapi.setClientOptions(this.playerId, {\n\t\t\tcreative: !isBeforeGame,\n\t\t\tuseFullInventory: false,\n\t\t\tcanAltAction: isBeforeGame,\n\t\t\tcanChange: false,\n\t\t\tcantBreakError: [\n\t\t\t\t{ str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } },\n\t\t\t],\n\t\t\tcantBuildError: [\n\t\t\t\t{ str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } },\n\t\t\t],\n\t\t\tcanPickUpItems: true,\n\t\t\tautoRespawn: false,\n\t\t\tsecsToRespawn: 3,\n\t\t\trespawnButtonText: isBeforeGame ? "general:respawn" : "sessionBasedGame:spectate",\n\t\t\tusePlayAgainButton: true,\n\t\t})\n\t\tapi.setEveryoneSettingForPlayer(this.playerId, "canSee", true)\n\t\tthis.updateOtherEntitySettings(true)\n\t\tapi.resetCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect)\n\n\t\tfor (const effect of api.getEffects(this.playerId)) {\n\t\t\tapi.removeEffect(this.playerId, effect)\n\t\t}\n\t\tapi.clearInventory(this.playerId)\n\n\t\tthis.game.checkWin()\n\t}\n\n\tprivate updateOtherEntitySettings(isSpectating: boolean) {\n\t\t// pass in isSpectating in case games set it after calling startPlaying()/startSpectating()\n\t\t// Lobby players all carry isSpectating, so fading there would grey out the whole lobby\n\t\tconst fadeSpectators = this.game.spectatorsAreFaded()\n\t\tfor (const player of this.game.getPlayers()) {\n\t\t\tconst canAttack = !isSpectating && !player.isSpectating && (this.playerId === player.playerId || this.team !== player.team)\n\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "canAttack", canAttack)\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "canAttack", canAttack)\n\n\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "canSee", isSpectating || !player.isSpectating)\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "canSee", player.isSpectating || !isSpectating)\n\n\t\t\t// Our own fade, and the only place it gets cleared again. Also covers the self pair.\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "opacity", fadeSpectators && isSpectating ? SPECTATOR_OPACITY : 1)\n\t\t\t// Others are only ever faded in, never cleared, so an opacity a game set for its own\n\t\t\t// effect survives until that player\'s own startPlaying clears it.\n\t\t\tif (player.playerId !== this.playerId && fadeSpectators && player.isSpectating) {\n\t\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "opacity", SPECTATOR_OPACITY)\n\t\t\t}\n\t\t}\n\t}\n\n\tonMessage(): ChatTags {\n\t\tif (this.game.gamePhase === "beforeGame") {\n\t\t\treturn undefined\n\t\t}\n\t\tconst team = this.team\n\t\tif (!team) {\n\t\t\treturn [\n\t\t\t\tstyle("[", this.game.messageColours.info),\n\t\t\t\tstyle({ translationKey: "sessionBasedGame:spectator" }, this.game.messageColours.info),\n\t\t\t\tstyle("]", this.game.messageColours.info),\n\t\t\t]\n\t\t}\n\n\t\treturn [style("[", team.colour), style(team.name, team.colour), style("]", team.colour)]\n\t}\n\n\tonRespawnRequest(): Pos | undefined {\n\t\tlet spawnArea: RecursiveReadonly<{ spawn: Pos; spawnFacing: Pos }> | undefined\n\t\tif (this.team && this.game.map?.teams[this.team.name]) {\n\t\t\tspawnArea = this.game.map.teams[this.team.name]\n\t\t} else if (this.game.gameOptions.lobby) {\n\t\t\tspawnArea = this.game.gameOptions.lobby\n\t\t} else {\n\t\t\treturn undefined\n\t\t}\n\n\t\tconst { spawn, spawnFacing } = spawnArea\n\t\tconst { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect)\n\t\tconst playAreaSpawn: Pos = [playAreaLow[0] + spawn[0] + 0.5, playAreaLow[1] + spawn[1] + 0.5, playAreaLow[2] + spawn[2] + 0.5]\n\t\tapi.setVelocity(this.playerId, 0, 0, 0)\n\t\tapi.setCameraDirection(this.playerId, spawnFacing as Pos)\n\t\treturn playAreaSpawn\n\t}\n\n\t/**\n\t * Gets the position of the player relative to the play area.\n\t * @returns The position of the player relative to the play area.\n\t */\n\tgetPositionInPlayArea(): Pos {\n\t\tconst { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect)\n\t\tconst position = api.getPosition(this.playerId)\n\t\treturn [position[0] - playAreaLow[0], position[1] - playAreaLow[1], position[2] - playAreaLow[2]]\n\t}\n}\n',
          "helpers.ts": 'import { CustomTextStyling, Pos, RecursiveReadonly, TranslatedText } from "@bloxd"\nimport { MapSource, MaybeRecursiveReadonly } from "./types"\n\nexport function style(msg: string | TranslatedText, colour: string): CustomTextStyling {\n\treturn [{ str: msg, style: { colour: colour } }]\n}\n\nexport function roundOutwardsToChunkBoundary(rect: RecursiveReadonly<[Pos, Pos]>): [Pos, Pos] {\n\tconst { low, high } = getLowHigh(rect)\n\treturn [\n\t\t[Math.floor(low[0] / 32) * 32, Math.floor(low[1] / 32) * 32, Math.floor(low[2] / 32) * 32],\n\t\t[Math.ceil(high[0] / 32) * 32, Math.ceil(high[1] / 32) * 32, Math.ceil(high[2] / 32) * 32],\n\t]\n}\n\nexport function getDimensions(rect: MaybeRecursiveReadonly<[Pos, Pos]>): { l: number; w: number; h: number } {\n\tconst [pos1, pos2] = rect\n\treturn {\n\t\tl: Math.abs(pos1[0] - pos2[0]),\n\t\tw: Math.abs(pos1[1] - pos2[1]),\n\t\th: Math.abs(pos1[2] - pos2[2]),\n\t}\n}\n\nexport function getLowHigh(rect: RecursiveReadonly<[Pos, Pos]>): { low: Pos; high: Pos } {\n\tconst [pos1, pos2] = rect\n\treturn {\n\t\tlow: [Math.min(pos1[0], pos2[0]), Math.min(pos1[1], pos2[1]), Math.min(pos1[2], pos2[2])],\n\t\thigh: [Math.max(pos1[0], pos2[0]), Math.max(pos1[1], pos2[1]), Math.max(pos1[2], pos2[2])],\n\t}\n}\n\nexport function getSourceRect(source: MapSource): [Pos, Pos] {\n\tif (source.schematic !== undefined) {\n\t\treturn roundOutwardsToChunkBoundary([[0, 0, 0], api.getSchematicDimensions(source.schematic)])\n\t}\n\treturn roundOutwardsToChunkBoundary(source.rect)\n}\n\nexport function preloadRect(rect: MaybeRecursiveReadonly<[Pos, Pos]>) {\n\t// Preloads the chunks in the rectangle to ensure they\'re loaded when the game starts\n\tconst { low: mapLow, high: mapHigh } = getLowHigh(rect)\n\tfor (let x = mapLow[0]; x < mapHigh[0]; x += 32) {\n\t\tfor (let y = mapLow[1]; y < mapHigh[1]; y += 32) {\n\t\t\tfor (let z = mapLow[2]; z < mapHigh[2]; z += 32) {\n\t\t\t\tapi.getBlock(x, y, z)\n\t\t\t}\n\t\t}\n\t}\n}\n\nfunction numToTwoDigStr(n: number) {\n\treturn (n < 10 ? "0" : "") + n\n}\n\n/**\n * Display ms in format mm:ss, or hh:mm:ss if hours > 0\n * ss is rounded up (i.e. if ms > 0 then ss always 01 or more)\n */\nexport function displayMs(ms: number): string {\n\tconst totalS = Math.ceil(ms / 1000) // Round up to nearest second\n\tconst hours = Math.floor(totalS / 3600)\n\tconst min = Math.floor((totalS % 3600) / 60)\n\tconst sec = Math.floor(totalS % 60)\n\tif (hours > 0) {\n\t\treturn `${hours}:${numToTwoDigStr(min)}:${numToTwoDigStr(sec)}`\n\t}\n\treturn `${min}:${numToTwoDigStr(sec)}`\n}\n',
          "index.ts": 'import { ChatTags, CustomTextStyling, EntityId, PlayerId, Pos, TranslatedText, RecursiveReadonly, BlockName } from "@bloxd"\nimport { BaseTeamInfo, BaseMapInfo, MapSource, SessionBasedGameSetupOptions } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { SessionBasedGame } from "./SessionBasedGame"\nimport { roundOutwardsToChunkBoundary, getDimensions, preloadRect, style, getSourceRect } from "./helpers"\n\nlet game: SessionBasedGame<any, any, SessionBasedPlayer<any, any>> | null = null\n\nonPlayerJoin = (playerId: PlayerId) => {\n\tgame?.onPlayerJoin(playerId)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tgame?.onPlayerLeave(playerId)\n}\n\ntick = () => {\n\tgame?.tick()\n}\n\nonPlayerChat = (playerId: PlayerId, message: string) => {\n\treturn game?.onPlayerChat(playerId, message)\n}\n\nonMobKilledPlayer = (mobId: EntityId, playerId: PlayerId) => {\n\tgame?.onPlayerDie(playerId)\n}\n\nonPlayerKilledOtherPlayer = (killerId: PlayerId, victimId: PlayerId) => {\n\tgame?.onPlayerDie(victimId)\n}\n\nonRespawnRequest = (playerId: PlayerId) => {\n\treturn game?.getPlayer(playerId)?.onRespawnRequest()\n}\n\nonPlayerDamagingMob = (playerId: PlayerId) => {\n\treturn game?.onPlayerDamagingMob(playerId)\n}\n\nonPlayerBoughtShopItem = (playerId: PlayerId, categoryKey: string, itemKey: string) => {\n\tgame?.onPlayerBoughtShopItem(playerId, categoryKey, itemKey)\n}\n\nonBlockStandStart = (playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) => {\n\tgame?.onBlockStandStart(playerId, x, y, z, blockName)\n}\n\n/**\n * Create a new SessionBasedGame.\n * @param opts - The options for the game.\n * @param opts.teams - The teams for the game. This should include the team name, max players for this team, and hex colour.\n * @param opts.maps - The maps for the game. This should include the map name, source rectangle or schematic path, and the spawn positions for each team.\n * @param opts.lobby - The lobby area. This should include the source rectangle or schematic path, spawn info, and team pads for team choosing.\n * @param opts.playAreaRect - The play area rectangle. These will be rounded outwards to the nearest chunk boundary\n * @param opts.maxSpectators - The maximum number of spectators allowed in the game.\n * @param opts.emptyLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby isn\'t full yet.\n * @param opts.fullLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby is full.\n * @param opts.gameResetInSecs - The number of seconds to wait before resetting the game after the game finishes.\n * @param opts.mapVotingEnabled - Whether to enable map voting.\n * @param opts.onStart - The function to call when the game starts.\n * @param opts.onFinish - The function to call when the game finishes.\n * @param opts.getRightInfoText - The function to call to get the RightInfoText for the game.\n * @param opts.playerConstructor - The constructor for the player class. This should be a class that extends SessionBasedPlayer\n * @returns The game instance\n */\nexport function createGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>>(\n\topts: SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>,\n): SessionBasedGame<TeamInfo, MapInfo, Player> {\n\tif (game) {\n\t\tthrow new Error("Game already setup")\n\t}\n\tif (opts.maps.length === 0) {\n\t\tthrow new Error("No maps provided")\n\t}\n\tif (opts.teams.length < 2) {\n\t\tthrow new Error(`At least 2 teams are required (got ${opts.teams.length})`)\n\t}\n\tfor (const team of opts.teams) {\n\t\tif (team.maxPlayers < 1) {\n\t\t\tthrow new Error(`Team ${team.name} max players must be at least 1`)\n\t\t}\n\t}\n\topts.playAreaRect = roundOutwardsToChunkBoundary(opts.playAreaRect)\n\tconst playAreaDimensions = getDimensions(opts.playAreaRect)\n\tpreloadRect(opts.playAreaRect)\n\n\tconst newMaps = []\n\tfor (const map of opts.maps) {\n\t\tconst newMap: MapInfo = {\n\t\t\t...map,\n\t\t\tsource: map.source.schematic !== undefined ? map.source : { ...map.source, rect: roundOutwardsToChunkBoundary(map.source.rect) },\n\t\t}\n\t\tconst mapDimensions = getDimensions(getSourceRect(newMap.source))\n\t\tif (mapDimensions.l > playAreaDimensions.l || mapDimensions.w > playAreaDimensions.w || mapDimensions.h > playAreaDimensions.h) {\n\t\t\tthrow new Error(`Map ${map.name} is too large for play area`)\n\t\t}\n\n\t\t// preload the map chunks\n\t\tif (newMap.source.schematic === undefined) {\n\t\t\tpreloadRect(newMap.source.rect)\n\t\t}\n\t\tnewMaps.push(newMap)\n\t}\n\topts.maps = newMaps\n\n\topts.lobby = {\n\t\t...opts.lobby,\n\t\tsource:\n\t\t\topts.lobby.source.schematic !== undefined\n\t\t\t\t? opts.lobby.source\n\t\t\t\t: ({ ...opts.lobby.source, rect: roundOutwardsToChunkBoundary(opts.lobby.source.rect) } as MapSource),\n\t}\n\tconst lobbyDimensions = getDimensions(getSourceRect(opts.lobby.source))\n\tif (lobbyDimensions.l > playAreaDimensions.l || lobbyDimensions.w > playAreaDimensions.w || lobbyDimensions.h > playAreaDimensions.h) {\n\t\tthrow new Error(`Lobby is too large for play area`)\n\t}\n\tif (opts.lobby.source.schematic === undefined) {\n\t\tpreloadRect(opts.lobby.source.rect)\n\t}\n\n\tconst newGame = new SessionBasedGame<TeamInfo, MapInfo, Player>({\n\t\t...defaultSessionBasedGameSetupOptions,\n\t\t...opts,\n\t} as Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>)\n\tgame = newGame\n\treturn newGame\n}\n\nconst defaultSessionBasedGameSetupOptions: Required<\n\tOmit<\n\t\tSessionBasedGameSetupOptions<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>, SessionBasedPlayer<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>>>,\n\t\t"teams" | "maps" | "playAreaRect" | "lobby"\n\t>\n> = {\n\tmaxSpectators: 10,\n\temptyLobbyStartInSecs: 60,\n\tfullLobbyStartInSecs: 10,\n\tgameResetInSecs: 10,\n\tmapVotingEnabled: false,\n\tonStart: () => {\n\t\tapi.broadcastMessage(style("Game started", game?.messageColours.success))\n\t},\n\tonFinish: (winningTeam: BaseTeamInfo) => {\n\t\tapi.broadcastMessage(style(`${winningTeam.name} won the game`, winningTeam.colour))\n\t},\n\tgetRightInfoText: (player: SessionBasedPlayer<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>>) => {\n\t\treturn game?.getStartingInText()\n\t},\n\tplayerConstructor: SessionBasedPlayer,\n}\n\nexport { SessionBasedGame, SessionBasedPlayer, BaseTeamInfo, BaseMapInfo, SessionBasedGameSetupOptions }\n\nexport type { MapSource } from "./types"\n',
          "types.ts": 'import { BlockName, CustomTextStyling, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\n\nexport type BaseTeamInfo = RecursiveReadonly<{\n\tname: string\n\tmaxPlayers: number\n\tcolour: string\n}>\n\n/** A world rectangle (rounded outwards to chunk boundaries), or a project schematic path. */\nexport type MapSource = RecursiveReadonly<{ rect: [Pos, Pos]; schematic?: never } | { schematic: string; rect?: never }>\n\nexport type BaseMapInfo<TeamInfo extends BaseTeamInfo> = RecursiveReadonly<{\n\t/** The name of the map */\n\tname: string\n\t/** The icon of the map - used in the Map Voting Shop UI */\n\ticon: string\n\tsource: MapSource\n}> & {\n\t// Kept out of the RecursiveReadonly above and made readonly explicitly: TypeScript can\'t index a\n\t// Record keyed by a still-generic type (TeamInfo["name"]) once RecursiveReadonly\'s recursive\n\t// conditional type has wrapped it.\n\treadonly teams: Record<\n\t\tTeamInfo["name"],\n\t\tRecursiveReadonly<{\n\t\t\tspawn: Pos // offset from the lowest corner of the map (after rounding outwards)\n\t\t\tspawnFacing: Pos\n\t\t}>\n\t>\n}\n\ntype Constructor<T> = new (...args: any[]) => T\n\nexport type TeamPadInfo = RecursiveReadonly<{\n\trect: [Pos, Pos]\n\temptyBlock: BlockName\n\tfullBlock: BlockName\n}>\n\nexport type SessionBasedGameSetupOptions<\n\tTeamInfo extends BaseTeamInfo,\n\tMapInfo extends BaseMapInfo<TeamInfo>,\n\tPlayer extends SessionBasedPlayer<TeamInfo, MapInfo>,\n> = {\n\tteams: readonly TeamInfo[]\n\tmaps: readonly MapInfo[]\n\t/** Lobby area information */\n\tlobby: RecursiveReadonly<{\n\t\tsource: MapSource\n\t\tspawn: Pos\n\t\tspawnFacing: Pos\n\t}> & {\n\t\t// Kept out of the RecursiveReadonly above: TeamPadInfo is already recursively readonly on its\n\t\t// own, and re-wrapping a Record keyed by a still-generic type (TeamInfo["name"]) breaks indexing.\n\t\t/** Block coordinates representing the start and the end of the team pads. Offset from the lowest corner of the map (after rounding outwards). If not provided, team choosing will be disabled. */\n\t\tteamPads?: Record<TeamInfo["name"], TeamPadInfo>\n\t}\n\t/** Block coordinates representing the start and the end of the play area. These will be rounded outwards to the nearest chunk boundary */\n\tplayAreaRect: readonly [Pos, Pos]\n\t/** Maximum number of spectators allowed in the game */\n\tmaxSpectators?: number\n\t/** The number of seconds to wait before resetting the game after the game finishes */\n\temptyLobbyStartInSecs?: number\n\t/** The number of seconds to wait before starting the game when the lobby is full */\n\tfullLobbyStartInSecs?: number\n\t/** The number of seconds to wait before resetting the game after the game finishes */\n\tgameResetInSecs?: number\n\t/** Enable Map Voting - If enabled, players will be able to vote for the next map to play. */\n\tmapVotingEnabled?: boolean\n\t/** Function to call when the game starts */\n\tonStart?: () => void\n\t/** Function to call when the game finishes */\n\tonFinish?: (winningTeam: TeamInfo) => void\n\t/** Function to get the RightInfoText for a player */\n\tgetRightInfoText?: (player: SessionBasedPlayer<TeamInfo, MapInfo>) => string | CustomTextStyling | null\n\t/** The constructor for the player class. This should be a class that extends SessionBasedPlayer */\n\tplayerConstructor?: Constructor<Player>\n}\n\nexport type MaybeRecursiveReadonly<T> = RecursiveReadonly<T> | T\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\nvar __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  SessionBasedGame: () => SessionBasedGame2,\n  SessionBasedPlayer: () => SessionBasedPlayer,\n  createGame: () => createGame\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:helpers.ts\nfunction style(msg, colour) {\n  return [{ str: msg, style: { colour } }];\n}\nfunction roundOutwardsToChunkBoundary(rect) {\n  const { low, high } = getLowHigh(rect);\n  return [\n    [Math.floor(low[0] / 32) * 32, Math.floor(low[1] / 32) * 32, Math.floor(low[2] / 32) * 32],\n    [Math.ceil(high[0] / 32) * 32, Math.ceil(high[1] / 32) * 32, Math.ceil(high[2] / 32) * 32]\n  ];\n}\nfunction getDimensions(rect) {\n  const [pos1, pos2] = rect;\n  return {\n    l: Math.abs(pos1[0] - pos2[0]),\n    w: Math.abs(pos1[1] - pos2[1]),\n    h: Math.abs(pos1[2] - pos2[2])\n  };\n}\nfunction getLowHigh(rect) {\n  const [pos1, pos2] = rect;\n  return {\n    low: [Math.min(pos1[0], pos2[0]), Math.min(pos1[1], pos2[1]), Math.min(pos1[2], pos2[2])],\n    high: [Math.max(pos1[0], pos2[0]), Math.max(pos1[1], pos2[1]), Math.max(pos1[2], pos2[2])]\n  };\n}\nfunction getSourceRect(source) {\n  if (source.schematic !== void 0) {\n    return roundOutwardsToChunkBoundary([[0, 0, 0], api.getSchematicDimensions(source.schematic)]);\n  }\n  return roundOutwardsToChunkBoundary(source.rect);\n}\nfunction preloadRect(rect) {\n  const { low: mapLow, high: mapHigh } = getLowHigh(rect);\n  for (let x = mapLow[0]; x < mapHigh[0]; x += 32) {\n    for (let y = mapLow[1]; y < mapHigh[1]; y += 32) {\n      for (let z = mapLow[2]; z < mapHigh[2]; z += 32) {\n        api.getBlock(x, y, z);\n      }\n    }\n  }\n}\nfunction numToTwoDigStr(n) {\n  return (n < 10 ? "0" : "") + n;\n}\nfunction displayMs(ms) {\n  const totalS = Math.ceil(ms / 1e3);\n  const hours = Math.floor(totalS / 3600);\n  const min = Math.floor(totalS % 3600 / 60);\n  const sec = Math.floor(totalS % 60);\n  if (hours > 0) {\n    return `${hours}:${numToTwoDigStr(min)}:${numToTwoDigStr(sec)}`;\n  }\n  return `${min}:${numToTwoDigStr(sec)}`;\n}\n\n// world-code-plugin:SessionBasedPlayer.ts\nvar SPECTATOR_OPACITY = 0.5;\nvar SessionBasedPlayer = class {\n  constructor(playerId, game2) {\n    __publicField(this, "playerId", playerId);\n    __publicField(this, "game", game2);\n    __publicField(this, "isSpectating", true);\n    __publicField(this, "team", null);\n    __publicField(this, "requestedTeam", null);\n    __publicField(this, "qTextId", null);\n    api.setPlayerGamemode(this.playerId, "survival");\n    this.startSpectating();\n    this.spawn();\n  }\n  spawn() {\n    const spawnPosition = this.onRespawnRequest();\n    if (spawnPosition) {\n      api.setPosition(this.playerId, spawnPosition);\n    }\n  }\n  /**\n   * Sets the player as playing the game, setting their health, shields, and other settings.\n   * Automatically called at the start of a game for players assigned to a team.\n   */\n  startPlaying() {\n    this.isSpectating = false;\n    const maxHealth = api.getClientOption(this.playerId, "maxHealth");\n    api.setHealth(this.playerId, maxHealth);\n    if (api.getHealth(this.playerId) !== null) {\n      api.setShieldAmount(this.playerId, api.getClientOption(this.playerId, "initialShield"));\n    }\n    api.setClientOptions(this.playerId, {\n      initialHealth: maxHealth,\n      creative: false,\n      canAltAction: true,\n      canChange: false,\n      useFullInventory: true,\n      cantBreakError: "",\n      cantBuildError: [{ str: { translationKey: "general:cantBuildHere" } }],\n      canPickUpItems: true,\n      autoRespawn: true,\n      secsToRespawn: 5,\n      respawnButtonText: "sessionBasedGame:spectate",\n      usePlayAgainButton: true\n    });\n    this.updateOtherEntitySettings(false);\n    api.setCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect);\n    if (this.team) {\n      api.setTargetedPlayerSettingForEveryone(this.playerId, "killfeedColour", this.team.colour, true);\n      api.setTargetedPlayerSettingForEveryone(this.playerId, "colorInLobbyLeaderboard", this.team.colour, true);\n    }\n    this.spawn();\n  }\n  /**\n   * Sets the player as spectating the game, resetting their health, shields, and other settings.\n   * Automatically called at the start of a game for players not assigned to a team.\n   * Call this function to turn a player into a spectator (for example, once they die).\n   */\n  startSpectating() {\n    this.isSpectating = true;\n    this.team = null;\n    const isBeforeGame = this.game.gamePhase === "beforeGame";\n    api.setClientOptions(this.playerId, {\n      creative: !isBeforeGame,\n      useFullInventory: false,\n      canAltAction: isBeforeGame,\n      canChange: false,\n      cantBreakError: [\n        { str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } }\n      ],\n      cantBuildError: [\n        { str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } }\n      ],\n      canPickUpItems: true,\n      autoRespawn: false,\n      secsToRespawn: 3,\n      respawnButtonText: isBeforeGame ? "general:respawn" : "sessionBasedGame:spectate",\n      usePlayAgainButton: true\n    });\n    api.setEveryoneSettingForPlayer(this.playerId, "canSee", true);\n    this.updateOtherEntitySettings(true);\n    api.resetCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect);\n    for (const effect of api.getEffects(this.playerId)) {\n      api.removeEffect(this.playerId, effect);\n    }\n    api.clearInventory(this.playerId);\n    this.game.checkWin();\n  }\n  updateOtherEntitySettings(isSpectating) {\n    const fadeSpectators = this.game.spectatorsAreFaded();\n    for (const player of this.game.getPlayers()) {\n      const canAttack = !isSpectating && !player.isSpectating && (this.playerId === player.playerId || this.team !== player.team);\n      api.setOtherEntitySetting(this.playerId, player.playerId, "canAttack", canAttack);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "canAttack", canAttack);\n      api.setOtherEntitySetting(this.playerId, player.playerId, "canSee", isSpectating || !player.isSpectating);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "canSee", player.isSpectating || !isSpectating);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "opacity", fadeSpectators && isSpectating ? SPECTATOR_OPACITY : 1);\n      if (player.playerId !== this.playerId && fadeSpectators && player.isSpectating) {\n        api.setOtherEntitySetting(this.playerId, player.playerId, "opacity", SPECTATOR_OPACITY);\n      }\n    }\n  }\n  onMessage() {\n    if (this.game.gamePhase === "beforeGame") {\n      return void 0;\n    }\n    const team = this.team;\n    if (!team) {\n      return [\n        style("[", this.game.messageColours.info),\n        style({ translationKey: "sessionBasedGame:spectator" }, this.game.messageColours.info),\n        style("]", this.game.messageColours.info)\n      ];\n    }\n    return [style("[", team.colour), style(team.name, team.colour), style("]", team.colour)];\n  }\n  onRespawnRequest() {\n    let spawnArea;\n    if (this.team && this.game.map?.teams[this.team.name]) {\n      spawnArea = this.game.map.teams[this.team.name];\n    } else if (this.game.gameOptions.lobby) {\n      spawnArea = this.game.gameOptions.lobby;\n    } else {\n      return void 0;\n    }\n    const { spawn, spawnFacing } = spawnArea;\n    const { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect);\n    const playAreaSpawn = [playAreaLow[0] + spawn[0] + 0.5, playAreaLow[1] + spawn[1] + 0.5, playAreaLow[2] + spawn[2] + 0.5];\n    api.setVelocity(this.playerId, 0, 0, 0);\n    api.setCameraDirection(this.playerId, spawnFacing);\n    return playAreaSpawn;\n  }\n  /**\n   * Gets the position of the player relative to the play area.\n   * @returns The position of the player relative to the play area.\n   */\n  getPositionInPlayArea() {\n    const { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect);\n    const position = api.getPosition(this.playerId);\n    return [position[0] - playAreaLow[0], position[1] - playAreaLow[1], position[2] - playAreaLow[2]];\n  }\n};\n\n// world-code-plugin:MapVoter.ts\nvar import_helpers2 = require("@plugins/helpers");\nvar MAP_VOTING_CATEGORY = "__SBG_MAP_VOTING__";\nvar MAP_VOTING_ITEM_PREFIX = "__SBG_MAP_";\nvar MAP_OPTION_COUNT = 4;\nvar MapVoter = class {\n  constructor(maps, players) {\n    __publicField(this, "maps", maps);\n    __publicField(this, "players", players);\n    __publicField(this, "possibleMapOptions", []);\n    __publicField(this, "mapVotes", {});\n    __publicField(this, "mapVotingActive", false);\n  }\n  createMapVoting() {\n    if (this.mapVotingActive) {\n      return;\n    }\n    this.mapVotingActive = true;\n    api.configureShopCategory(MAP_VOTING_CATEGORY, {\n      customTitle: "Map Voting",\n      sortPriority: 0.5\n    });\n    for (const map of this.possibleMapOptions) {\n      api.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`);\n    }\n    const possibleOptions = this.maps.slice();\n    (0, import_helpers2.shuffleArray)(possibleOptions);\n    this.possibleMapOptions = possibleOptions.slice(0, MAP_OPTION_COUNT);\n    for (const map of this.possibleMapOptions) {\n      api.createShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        image: map.icon,\n        customTitle: map.name,\n        canBuy: true,\n        buyButtonText: "Votes: 0"\n      });\n    }\n    (0, import_helpers2.setTimeout)(() => {\n      for (const playerId in this.players) {\n        api.openShop(playerId, false, MAP_VOTING_CATEGORY);\n      }\n    }, 100);\n  }\n  onMapVote(playerId, categoryKey, shopItemKey) {\n    if (categoryKey !== MAP_VOTING_CATEGORY) {\n      return;\n    }\n    if (!this.mapVotingActive) {\n      return;\n    }\n    if (!shopItemKey.startsWith(MAP_VOTING_ITEM_PREFIX)) {\n      return;\n    }\n    const mapName = shopItemKey.replace(MAP_VOTING_ITEM_PREFIX, "");\n    if (!this.possibleMapOptions.some((map) => {\n      return map.name === mapName;\n    })) {\n      return;\n    }\n    const hadVotedBefore = !!this.mapVotes[playerId];\n    this.mapVotes[playerId] = mapName;\n    this.updateMapVotingForPlayer(playerId);\n    this.updateMapCountsForEveryone();\n    if (!hadVotedBefore) {\n      api.openShop(playerId, true);\n    }\n  }\n  onPlayerJoin(playerId) {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    this.updateMapVotingForPlayer(playerId);\n    (0, import_helpers2.setTimeout)(\n      () => {\n        api.openShop(playerId, false, MAP_VOTING_CATEGORY);\n      },\n      100,\n      playerId\n    );\n  }\n  onPlayerLeave(playerId) {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    delete this.mapVotes[playerId];\n    this.updateMapCountsForEveryone();\n  }\n  updateMapCountsForEveryone() {\n    for (const map of this.possibleMapOptions) {\n      const votes = Object.values(this.mapVotes).filter((v) => {\n        return v === map.name;\n      }).length;\n      api.updateShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        buyButtonText: `Votes: ${votes}`\n      });\n    }\n  }\n  updateMapVotingForPlayer(playerId) {\n    api.configureShopCategoryForPlayer(playerId, MAP_VOTING_CATEGORY, {\n      redDot: !this.mapVotes[playerId]\n    });\n    for (const map of this.possibleMapOptions) {\n      api.updateShopItemForPlayer(playerId, MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        canBuy: this.mapVotes[playerId] !== map.name,\n        isSelected: this.mapVotes[playerId] === map.name\n      });\n    }\n  }\n  endMapVoting() {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    this.mapVotingActive = false;\n    for (const map of this.possibleMapOptions) {\n      api.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`);\n    }\n    this.possibleMapOptions = [];\n    this.mapVotes = {};\n  }\n  chooseMap() {\n    if (!this.mapVotingActive) {\n      return null;\n    }\n    const votedPlayers = Object.keys(this.mapVotes);\n    if (votedPlayers.length === 0) {\n      return (0, import_helpers2.getRandomItem)(this.possibleMapOptions);\n    }\n    const randomPlayer = (0, import_helpers2.getRandomItem)(votedPlayers);\n    const choice = this.mapVotes[randomPlayer];\n    return this.maps.find((map) => {\n      return map.name === choice;\n    });\n  }\n};\n\n// world-code-plugin:SessionBasedGame.ts\nvar import_helpers4 = require("@plugins/helpers");\nvar SessionBasedGame2 = class {\n  constructor(gameOptions) {\n    __publicField(this, "gameOptions", gameOptions);\n    __publicField(this, "gamePhase", "beforeGame");\n    __publicField(this, "startingRound", false);\n    __publicField(this, "players", {});\n    __publicField(this, "map", null);\n    __publicField(this, "gameStartTime", 0);\n    __publicField(this, "startGameAt", Infinity);\n    __publicField(this, "endGameAt", Infinity);\n    __publicField(this, "mapVoter");\n    /** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n    __publicField(this, "mapLoadGeneration", 0);\n    __publicField(this, "messageColours", {\n      error: "#ff0000",\n      success: "#00ff00",\n      info: "#ffffff"\n    });\n    this.mapVoter = new MapVoter(this.gameOptions.maps, this.players);\n    this.resetGame(false);\n    (0, import_helpers4.setInterval)(() => {\n      this.sendRightInfoText();\n    }, 1e3);\n  }\n  get playersForFullLobby() {\n    return this.gameOptions.teams.reduce((a, b) => {\n      return a + b.maxPlayers;\n    }, 0);\n  }\n  get playerCount() {\n    return Object.keys(this.players).length;\n  }\n  /**\n   * Gets the player object for a given player ID.\n   * @param playerId The player ID to get the player for\n   */\n  getPlayer(playerId) {\n    return this.players[playerId];\n  }\n  /**\n   * Gets all the players in the game, including spectators.\n   * @returns An iterator of all the players in the game.\n   */\n  *getPlayers() {\n    for (const playerId in this.players) {\n      yield this.players[playerId];\n    }\n  }\n  getStartingInText() {\n    if (this.gamePhase !== "beforeGame") {\n      return [];\n    }\n    const timeLeft = this.startGameAt - api.now();\n    if (timeLeft < 0) {\n      return [];\n    }\n    return [\n      ...style({ translationKey: "sessionBasedGame:startingIn" }, this.messageColours.info),\n      " ",\n      ...style(`${displayMs(timeLeft)}`, timeLeft < 1e4 ? this.messageColours.success : this.messageColours.info)\n    ];\n  }\n  /**\n   * Gives all players coloured armour based on their team name. Spectators will get black armour.\n   * If their team name is not a valid colour, they will be skipped.\n   */\n  giveColouredArmourToEveryone() {\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      const prefix = player.team ? player.team.name : "Black";\n      try {\n        api.setItemSlot(playerId, 46, `${prefix} Wood Helmet`);\n        api.setItemSlot(playerId, 47, `${prefix} Wood Chestplate`);\n        api.setItemSlot(playerId, 48, `${prefix} Wood Gauntlets`);\n        api.setItemSlot(playerId, 49, `${prefix} Wood Leggings`);\n        api.setItemSlot(playerId, 50, `${prefix} Wood Boots`);\n      } catch (e) {\n        api.log(`Error giving coloured armour to player ${playerId}: ${e}`);\n      }\n    }\n  }\n  onPlayerJoin(playerId) {\n    this.players[playerId] = new this.gameOptions.playerConstructor(playerId, this);\n    this.mapVoter.onPlayerJoin(playerId);\n    this.updateTimeTillStart();\n  }\n  onPlayerLeave(playerId) {\n    if (!this.players[playerId]) {\n      return;\n    }\n    if (this.gamePhase === "beforeGame") {\n      const requestedTeam = this.players[playerId].requestedTeam;\n      if (requestedTeam) {\n        this.placeTeamPad(requestedTeam.name, false);\n      }\n    }\n    delete this.players[playerId];\n    this.checkWin();\n    this.mapVoter.onPlayerLeave(playerId);\n  }\n  onPlayerDie(playerId) {\n    this.checkWin();\n  }\n  checkWin() {\n    if (this.gamePhase !== "inGame") {\n      return;\n    }\n    const teamsAlive = this.getTeamsAlive();\n    if (teamsAlive.length === 1) {\n      this.makeTeamWin(teamsAlive[0]);\n    }\n  }\n  onPlayerChat(playerId, message) {\n    return this.players[playerId].onMessage();\n  }\n  onPlayerBoughtShopItem(playerId, categoryKey, itemKey) {\n    this.mapVoter.onMapVote(playerId, categoryKey, itemKey);\n  }\n  /**\n   * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n   * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n   */\n  onPlayerDamagingMob(playerId) {\n    if (this.gamePhase !== "beforeGame" && this.players[playerId]?.isSpectating) {\n      return "preventDamage";\n    }\n    return void 0;\n  }\n  tick() {\n    this.checkGameTransition();\n  }\n  getTeamsAlive() {\n    const teamsAlive = [];\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      if (player.team && !teamsAlive.includes(player.team)) {\n        teamsAlive.push(player.team);\n      }\n    }\n    return teamsAlive;\n  }\n  updateTimeTillStart() {\n    if (this.gamePhase === "beforeGame" && this.playerCount >= this.playersForFullLobby) {\n      this.setStartGame(this.gameOptions.fullLobbyStartInSecs);\n    }\n  }\n  setStartGame(startInSecs) {\n    const newStartAt = api.now() + startInSecs * 1e3;\n    this.startGameAt = Math.min(this.startGameAt, newStartAt);\n    api.broadcastMessage(style(`Starting in ${startInSecs}s...`, this.messageColours.info));\n  }\n  checkGameTransition() {\n    if (this.gamePhase === "beforeGame") {\n      const timeLeft = this.startGameAt - api.now();\n      if (timeLeft < 0) {\n        if (this.playerCount < 2) {\n          api.broadcastMessage(style("Not enough players to start game", this.messageColours.error));\n          this.startGameAt = Infinity;\n          this.setStartGame(this.gameOptions.emptyLobbyStartInSecs);\n        } else {\n          this.startGame();\n        }\n        return;\n      } else if (timeLeft < 5e3) {\n        const secsLeft = Math.ceil(timeLeft / 1e3);\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", style(`Game starts in ${secsLeft} seconds`, this.messageColours.info));\n        }\n      } else {\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", []);\n        }\n      }\n    }\n    if (this.gamePhase === "gameFinished") {\n      const timeLeft = this.endGameAt - api.now();\n      if (timeLeft < 0) {\n        this.resetGame(true);\n      } else if (timeLeft < 5e3) {\n        const secsLeft = Math.ceil(timeLeft / 1e3);\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", style(`Game ends in ${secsLeft} seconds`, this.messageColours.info));\n        }\n      }\n    }\n  }\n  sendRightInfoText() {\n    for (const playerId in this.players) {\n      const rightInfoText = this.gameOptions.getRightInfoText(this.players[playerId]);\n      if (rightInfoText) {\n        api.setClientOption(playerId, "RightInfoText", rightInfoText);\n      }\n    }\n  }\n  loadMap(source) {\n    const rect = getSourceRect(source);\n    const mapDimensions = getDimensions(rect);\n    const { low: mapLow } = getLowHigh(rect);\n    const { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect);\n    const generation = ++this.mapLoadGeneration;\n    const isCurrent = () => {\n      return generation === this.mapLoadGeneration;\n    };\n    for (let x = 0; x < mapDimensions.l; x += 32) {\n      for (let y = 0; y < mapDimensions.w; y += 32) {\n        for (let z = 0; z < mapDimensions.h; z += 32) {\n          const mapChunkPos = [mapLow[0] + x, mapLow[1] + y, mapLow[2] + z];\n          const playAreaChunkPos = [playAreaLow[0] + x, playAreaLow[1] + y, playAreaLow[2] + z];\n          if (source.schematic !== void 0) {\n            api.setChunkAsSchematic(source.schematic, mapChunkPos, playAreaChunkPos);\n          } else {\n            (0, import_helpers4.forceLoadChunk)(mapChunkPos[0], mapChunkPos[1], mapChunkPos[2], () => {\n              if (isCurrent()) {\n                api.copyChunk(mapChunkPos, playAreaChunkPos);\n              }\n            });\n          }\n        }\n      }\n    }\n    const mapEnd = [playAreaLow[0] + mapDimensions.l, playAreaLow[1] + mapDimensions.w, playAreaLow[2] + mapDimensions.h];\n    clearPlayAreaOutsideSource(playAreaLow, playAreaHigh, mapEnd, isCurrent);\n  }\n  startGame() {\n    api.setMaxPlayers(1, this.playersForFullLobby + this.gameOptions.maxSpectators);\n    this.assignTeams();\n    this.map = null;\n    if (this.gameOptions.mapVotingEnabled) {\n      this.map = this.mapVoter.chooseMap();\n      this.mapVoter.endMapVoting();\n    }\n    if (!this.map) {\n      this.map = (0, import_helpers4.getRandomItem)(this.gameOptions.maps);\n    }\n    this.startingRound = true;\n    try {\n      for (const playerId in this.players) {\n        api.setClientOption(playerId, "middleTextUpper", []);\n        if (this.players[playerId].team) {\n          this.players[playerId].startPlaying();\n        } else {\n          this.players[playerId].startSpectating();\n        }\n      }\n      this.loadMap(this.map.source);\n      this.gameStartTime = api.now();\n      this.gamePhase = "inGame";\n    } finally {\n      this.startingRound = false;\n    }\n    this.gameOptions.onStart();\n  }\n  /**\n   * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n   * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n   * along the way need fading too.\n   */\n  spectatorsAreFaded() {\n    return this.startingRound || this.gamePhase === "inGame";\n  }\n  assignTeams() {\n    const teamCounts = Object.fromEntries(\n      this.gameOptions.teams.map((team) => {\n        return [team.name, 0];\n      })\n    );\n    const requestedPlayers = [];\n    const unrequestedPlayers = [];\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      if (player.requestedTeam) {\n        requestedPlayers.push(playerId);\n      } else {\n        unrequestedPlayers.push(playerId);\n      }\n    }\n    (0, import_helpers4.shuffleArray)(unrequestedPlayers);\n    const playerIds = [...requestedPlayers, ...unrequestedPlayers];\n    for (const playerId of playerIds) {\n      const player = this.players[playerId];\n      if (player.requestedTeam) {\n        player.team = player.requestedTeam;\n        teamCounts[player.requestedTeam.name]++;\n        continue;\n      }\n      let smallestTeamPlayers = Infinity;\n      let smallestTeam = null;\n      for (const team of this.gameOptions.teams) {\n        const numOnTeam = teamCounts[team.name];\n        if (numOnTeam < smallestTeamPlayers && numOnTeam < team.maxPlayers) {\n          smallestTeamPlayers = numOnTeam;\n          smallestTeam = team;\n        }\n      }\n      if (smallestTeam === null) {\n        continue;\n      }\n      this.players[playerId].team = smallestTeam;\n      teamCounts[smallestTeam.name]++;\n    }\n  }\n  /**\n   * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n   * Automatically called when there is only one team left.\n   * @param winningTeam - The team object that won the game.\n   */\n  makeTeamWin(winningTeam) {\n    if (this.gamePhase !== "inGame") {\n      return;\n    }\n    this.gamePhase = "gameFinished";\n    this.gameOptions.onFinish(winningTeam);\n    this.endGameAt = api.now() + this.gameOptions.gameResetInSecs * 1e3;\n  }\n  resetGame(restart) {\n    this.gamePhase = "beforeGame";\n    this.startGameAt = Infinity;\n    this.endGameAt = Infinity;\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      player.startSpectating();\n      player.requestedTeam = null;\n      if (restart) {\n        api.killLifeform(playerId);\n      }\n    }\n    api.setMaxPlayers(this.playersForFullLobby, this.playersForFullLobby + this.gameOptions.maxSpectators);\n    this.loadMap(this.gameOptions.lobby.source);\n    if (this.gameOptions.lobby.teamPads) {\n      this.placeTeamPads();\n    }\n    this.setStartGame(this.gameOptions.emptyLobbyStartInSecs);\n    if (this.gameOptions.mapVotingEnabled) {\n      this.mapVoter.createMapVoting();\n    }\n  }\n  onBlockStandStart(playerId, x, y, z, blockName) {\n    if (!this.gameOptions.lobby.teamPads) {\n      return;\n    }\n    if (this.gamePhase !== "beforeGame") {\n      return;\n    }\n    const player = this.players[playerId];\n    let team = null;\n    const { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect);\n    for (const teamPadName in this.gameOptions.lobby.teamPads) {\n      const teamPadInfo = this.gameOptions.lobby.teamPads[teamPadName];\n      const { low: rectLow, high: rectHigh } = getLowHigh(teamPadInfo.rect);\n      rectLow[0] += playAreaLow[0];\n      rectLow[1] += playAreaLow[1];\n      rectLow[2] += playAreaLow[2];\n      rectHigh[0] += playAreaLow[0];\n      rectHigh[1] += playAreaLow[1];\n      rectHigh[2] += playAreaLow[2];\n      if (api.isInsideRect([x, y, z], rectLow, rectHigh)) {\n        team = this.gameOptions.teams.find((team2) => {\n          return team2.name === teamPadName;\n        });\n        break;\n      }\n    }\n    if (!team) {\n      return;\n    }\n    const oldTeam = player.requestedTeam;\n    if (oldTeam === team) {\n      return;\n    }\n    let requestCount = 0;\n    for (const playerId2 in this.players) {\n      const player2 = this.players[playerId2];\n      if (player2.requestedTeam === team) {\n        requestCount++;\n      }\n    }\n    if (player.qTextId) {\n      api.removeFromQueue(player.qTextId);\n    }\n    if (requestCount >= team.maxPlayers) {\n      if (player.requestedTeam !== team) {\n        player.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team is full`, this.messageColours.error), 1e3);\n      }\n      this.placeTeamPad(team.name, true);\n      return;\n    }\n    player.requestedTeam = team;\n    player.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team selected`, this.messageColours.success), 1e3);\n    if (oldTeam !== team) {\n      if (oldTeam) {\n        this.placeTeamPad(oldTeam.name, false);\n      }\n      const isFull = requestCount + 1 >= team.maxPlayers;\n      this.placeTeamPad(team.name, isFull);\n    }\n  }\n  placeTeamPad(teamName, full) {\n    const { low: playAreaLow } = getLowHigh(this.gameOptions.playAreaRect);\n    const { rect, emptyBlock, fullBlock } = this.gameOptions.lobby.teamPads[teamName];\n    const { low: rectLow, high: rectHigh } = getLowHigh(rect);\n    for (let x = rectLow[0] + playAreaLow[0]; x <= rectHigh[0] + playAreaLow[0]; x += 32) {\n      for (let y = rectLow[1] + playAreaLow[1]; y <= rectHigh[1] + playAreaLow[1]; y += 32) {\n        for (let z = rectLow[2] + playAreaLow[2]; z <= rectHigh[2] + playAreaLow[2]; z += 32) {\n          (0, import_helpers4.forceLoadChunk)(x, y, z, () => {\n            const endX = Math.min(x + 31, rectHigh[0] + playAreaLow[0]);\n            const endY = Math.min(y + 31, rectHigh[1] + playAreaLow[1]);\n            const endZ = Math.min(z + 31, rectHigh[2] + playAreaLow[2]);\n            fillBox([x, y, z], [endX, endY, endZ], full ? fullBlock : emptyBlock);\n          });\n        }\n      }\n    }\n  }\n  placeTeamPads() {\n    for (const teamName in this.gameOptions.lobby.teamPads) {\n      this.placeTeamPad(teamName, false);\n    }\n  }\n};\nfunction clearPlayAreaOutsideSource(low, high, sourceHigh, isCurrent) {\n  if (!(low[0] < high[0] && low[1] < high[1] && low[2] < high[2])) {\n    return;\n  }\n  fillBox([high[0], low[1], low[2]], [high[0], high[1], high[2]], "Air");\n  fillBox([low[0], high[1], low[2]], [high[0] - 1, high[1], high[2]], "Air");\n  fillBox([low[0], low[1], high[2]], [high[0] - 1, high[1] - 1, high[2]], "Air");\n  const chunks = [];\n  for (let x = low[0]; x < high[0]; x += 32) {\n    for (let y = low[1]; y < high[1]; y += 32) {\n      for (let z = low[2]; z < high[2]; z += 32) {\n        if (x < sourceHigh[0] && y < sourceHigh[1] && z < sourceHigh[2]) {\n          continue;\n        }\n        chunks.push([x, y, z]);\n      }\n    }\n  }\n  if (chunks.length === 0) {\n    return;\n  }\n  const clear = () => {\n    if (!isCurrent()) {\n      return;\n    }\n    const emptyChunk = chunks.find((chunk) => {\n      return api.getBlock(chunk[0], chunk[1], chunk[2]) !== "Unloaded";\n    });\n    if (!emptyChunk) {\n      (0, import_helpers4.setTimeout)(clear, 100);\n      return;\n    }\n    fillBox(emptyChunk, [emptyChunk[0] + 31, emptyChunk[1] + 31, emptyChunk[2] + 31], "Air");\n    for (const chunk of chunks) {\n      if (chunk !== emptyChunk) {\n        api.copyChunk(emptyChunk, chunk);\n      }\n    }\n  };\n  clear();\n}\nfunction fillBox(pos1, pos2, block) {\n  const maxRectVol = 360;\n  const {\n    low: [x1, y1, z1],\n    high: [x2, y2, z2]\n  } = getLowHigh([pos1, pos2]);\n  const zSizeFull = z2 - z1 + 1;\n  const zStep = Math.min(zSizeFull, maxRectVol);\n  for (let z = z1; z <= z2; z += zStep) {\n    const zEnd = Math.min(z2, z + zStep - 1);\n    const zSize = zEnd - z + 1;\n    const yStep = Math.max(1, Math.floor(maxRectVol / zSize));\n    for (let y = y1; y <= y2; y += yStep) {\n      const yEnd = Math.min(y2, y + yStep - 1);\n      const yz = (yEnd - y + 1) * zSize;\n      const xStep = Math.max(1, Math.floor(maxRectVol / yz));\n      for (let x = x1; x <= x2; x += xStep) {\n        const xEnd = Math.min(x2, x + xStep - 1);\n        api.setBlockRect([x, y, z], [xEnd, yEnd, zEnd], block);\n      }\n    }\n  }\n}\n\n// world-code-plugin:index.ts\nvar game = null;\nonPlayerJoin = (playerId) => {\n  game?.onPlayerJoin(playerId);\n};\nonPlayerLeave = (playerId) => {\n  game?.onPlayerLeave(playerId);\n};\ntick = () => {\n  game?.tick();\n};\nonPlayerChat = (playerId, message) => {\n  return game?.onPlayerChat(playerId, message);\n};\nonMobKilledPlayer = (mobId, playerId) => {\n  game?.onPlayerDie(playerId);\n};\nonPlayerKilledOtherPlayer = (killerId, victimId) => {\n  game?.onPlayerDie(victimId);\n};\nonRespawnRequest = (playerId) => {\n  return game?.getPlayer(playerId)?.onRespawnRequest();\n};\nonPlayerDamagingMob = (playerId) => {\n  return game?.onPlayerDamagingMob(playerId);\n};\nonPlayerBoughtShopItem = (playerId, categoryKey, itemKey) => {\n  game?.onPlayerBoughtShopItem(playerId, categoryKey, itemKey);\n};\nonBlockStandStart = (playerId, x, y, z, blockName) => {\n  game?.onBlockStandStart(playerId, x, y, z, blockName);\n};\nfunction createGame(opts) {\n  if (game) {\n    throw new Error("Game already setup");\n  }\n  if (opts.maps.length === 0) {\n    throw new Error("No maps provided");\n  }\n  if (opts.teams.length < 2) {\n    throw new Error(`At least 2 teams are required (got ${opts.teams.length})`);\n  }\n  for (const team of opts.teams) {\n    if (team.maxPlayers < 1) {\n      throw new Error(`Team ${team.name} max players must be at least 1`);\n    }\n  }\n  opts.playAreaRect = roundOutwardsToChunkBoundary(opts.playAreaRect);\n  const playAreaDimensions = getDimensions(opts.playAreaRect);\n  preloadRect(opts.playAreaRect);\n  const newMaps = [];\n  for (const map of opts.maps) {\n    const newMap = {\n      ...map,\n      source: map.source.schematic !== void 0 ? map.source : { ...map.source, rect: roundOutwardsToChunkBoundary(map.source.rect) }\n    };\n    const mapDimensions = getDimensions(getSourceRect(newMap.source));\n    if (mapDimensions.l > playAreaDimensions.l || mapDimensions.w > playAreaDimensions.w || mapDimensions.h > playAreaDimensions.h) {\n      throw new Error(`Map ${map.name} is too large for play area`);\n    }\n    if (newMap.source.schematic === void 0) {\n      preloadRect(newMap.source.rect);\n    }\n    newMaps.push(newMap);\n  }\n  opts.maps = newMaps;\n  opts.lobby = {\n    ...opts.lobby,\n    source: opts.lobby.source.schematic !== void 0 ? opts.lobby.source : { ...opts.lobby.source, rect: roundOutwardsToChunkBoundary(opts.lobby.source.rect) }\n  };\n  const lobbyDimensions = getDimensions(getSourceRect(opts.lobby.source));\n  if (lobbyDimensions.l > playAreaDimensions.l || lobbyDimensions.w > playAreaDimensions.w || lobbyDimensions.h > playAreaDimensions.h) {\n    throw new Error(`Lobby is too large for play area`);\n  }\n  if (opts.lobby.source.schematic === void 0) {\n    preloadRect(opts.lobby.source.rect);\n  }\n  const newGame = new SessionBasedGame2({\n    ...defaultSessionBasedGameSetupOptions,\n    ...opts\n  });\n  game = newGame;\n  return newGame;\n}\nvar defaultSessionBasedGameSetupOptions = {\n  maxSpectators: 10,\n  emptyLobbyStartInSecs: 60,\n  fullLobbyStartInSecs: 10,\n  gameResetInSecs: 10,\n  mapVotingEnabled: false,\n  onStart: () => {\n    api.broadcastMessage(style("Game started", game?.messageColours.success));\n  },\n  onFinish: (winningTeam) => {\n    api.broadcastMessage(style(`${winningTeam.name} won the game`, winningTeam.colour));\n  },\n  getRightInfoText: (player) => {\n    return game?.getStartingInText();\n  },\n  playerConstructor: SessionBasedPlayer\n};\n',
        types: 'import * as _bloxd from \'@bloxd\';\nimport { PlayerId, CustomTextStyling, BlockName, ChatTags, Pos, RecursiveReadonly } from \'@bloxd\';\n\ndeclare class SessionBasedGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> {\n    readonly gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>;\n    gamePhase: "beforeGame" | "inGame" | "gameFinished";\n    private startingRound;\n    private players;\n    map: MapInfo | null;\n    private gameStartTime;\n    private startGameAt;\n    private endGameAt;\n    private mapVoter;\n    /** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n    private mapLoadGeneration;\n    messageColours: {\n        error: string;\n        success: string;\n        info: string;\n    };\n    private get playersForFullLobby();\n    private get playerCount();\n    constructor(gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>);\n    /**\n     * Gets the player object for a given player ID.\n     * @param playerId The player ID to get the player for\n     */\n    getPlayer(playerId: PlayerId): Player;\n    /**\n     * Gets all the players in the game, including spectators.\n     * @returns An iterator of all the players in the game.\n     */\n    getPlayers(): Generator<Player>;\n    getStartingInText(): string | CustomTextStyling;\n    /**\n     * Gives all players coloured armour based on their team name. Spectators will get black armour.\n     * If their team name is not a valid colour, they will be skipped.\n     */\n    giveColouredArmourToEveryone(): void;\n    onPlayerJoin(playerId: PlayerId): void;\n    onPlayerLeave(playerId: PlayerId): void;\n    onPlayerDie(playerId: PlayerId): void;\n    checkWin(): void;\n    onPlayerChat(playerId: PlayerId, message: string): _bloxd.ChatTags;\n    onPlayerBoughtShopItem(playerId: PlayerId, categoryKey: string, itemKey: string): void;\n    /**\n     * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n     * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n     */\n    onPlayerDamagingMob(playerId: PlayerId): "preventDamage" | undefined;\n    tick(): void;\n    private getTeamsAlive;\n    private updateTimeTillStart;\n    private setStartGame;\n    private checkGameTransition;\n    private sendRightInfoText;\n    private loadMap;\n    private startGame;\n    /**\n     * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n     * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n     * along the way need fading too.\n     */\n    spectatorsAreFaded(): boolean;\n    private assignTeams;\n    /**\n     * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n     * Automatically called when there is only one team left.\n     * @param winningTeam - The team object that won the game.\n     */\n    makeTeamWin(winningTeam: TeamInfo | null): void;\n    private resetGame;\n    onBlockStandStart(playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName): void;\n    private placeTeamPad;\n    private placeTeamPads;\n}\n\ndeclare class SessionBasedPlayer<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n    readonly playerId: PlayerId;\n    readonly game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>;\n    isSpectating: boolean;\n    team: TeamInfo | null;\n    requestedTeam: TeamInfo | null;\n    qTextId: string | null;\n    constructor(playerId: PlayerId, game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>);\n    private spawn;\n    /**\n     * Sets the player as playing the game, setting their health, shields, and other settings.\n     * Automatically called at the start of a game for players assigned to a team.\n     */\n    startPlaying(): void;\n    /**\n     * Sets the player as spectating the game, resetting their health, shields, and other settings.\n     * Automatically called at the start of a game for players not assigned to a team.\n     * Call this function to turn a player into a spectator (for example, once they die).\n     */\n    startSpectating(): void;\n    private updateOtherEntitySettings;\n    onMessage(): ChatTags;\n    onRespawnRequest(): Pos | undefined;\n    /**\n     * Gets the position of the player relative to the play area.\n     * @returns The position of the player relative to the play area.\n     */\n    getPositionInPlayArea(): Pos;\n}\n\ntype BaseTeamInfo = RecursiveReadonly<{\n    name: string;\n    maxPlayers: number;\n    colour: string;\n}>;\n/** A world rectangle (rounded outwards to chunk boundaries), or a project schematic path. */\ntype MapSource = RecursiveReadonly<{\n    rect: [Pos, Pos];\n    schematic?: never;\n} | {\n    schematic: string;\n    rect?: never;\n}>;\ntype BaseMapInfo<TeamInfo extends BaseTeamInfo> = RecursiveReadonly<{\n    /** The name of the map */\n    name: string;\n    /** The icon of the map - used in the Map Voting Shop UI */\n    icon: string;\n    source: MapSource;\n}> & {\n    readonly teams: Record<TeamInfo["name"], RecursiveReadonly<{\n        spawn: Pos;\n        spawnFacing: Pos;\n    }>>;\n};\ntype Constructor<T> = new (...args: any[]) => T;\ntype TeamPadInfo = RecursiveReadonly<{\n    rect: [Pos, Pos];\n    emptyBlock: BlockName;\n    fullBlock: BlockName;\n}>;\ntype SessionBasedGameSetupOptions<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> = {\n    teams: readonly TeamInfo[];\n    maps: readonly MapInfo[];\n    /** Lobby area information */\n    lobby: RecursiveReadonly<{\n        source: MapSource;\n        spawn: Pos;\n        spawnFacing: Pos;\n    }> & {\n        /** Block coordinates representing the start and the end of the team pads. Offset from the lowest corner of the map (after rounding outwards). If not provided, team choosing will be disabled. */\n        teamPads?: Record<TeamInfo["name"], TeamPadInfo>;\n    };\n    /** Block coordinates representing the start and the end of the play area. These will be rounded outwards to the nearest chunk boundary */\n    playAreaRect: readonly [Pos, Pos];\n    /** Maximum number of spectators allowed in the game */\n    maxSpectators?: number;\n    /** The number of seconds to wait before resetting the game after the game finishes */\n    emptyLobbyStartInSecs?: number;\n    /** The number of seconds to wait before starting the game when the lobby is full */\n    fullLobbyStartInSecs?: number;\n    /** The number of seconds to wait before resetting the game after the game finishes */\n    gameResetInSecs?: number;\n    /** Enable Map Voting - If enabled, players will be able to vote for the next map to play. */\n    mapVotingEnabled?: boolean;\n    /** Function to call when the game starts */\n    onStart?: () => void;\n    /** Function to call when the game finishes */\n    onFinish?: (winningTeam: TeamInfo) => void;\n    /** Function to get the RightInfoText for a player */\n    getRightInfoText?: (player: SessionBasedPlayer<TeamInfo, MapInfo>) => string | CustomTextStyling | null;\n    /** The constructor for the player class. This should be a class that extends SessionBasedPlayer */\n    playerConstructor?: Constructor<Player>;\n};\n\n/**\n * Create a new SessionBasedGame.\n * @param opts - The options for the game.\n * @param opts.teams - The teams for the game. This should include the team name, max players for this team, and hex colour.\n * @param opts.maps - The maps for the game. This should include the map name, source rectangle or schematic path, and the spawn positions for each team.\n * @param opts.lobby - The lobby area. This should include the source rectangle or schematic path, spawn info, and team pads for team choosing.\n * @param opts.playAreaRect - The play area rectangle. These will be rounded outwards to the nearest chunk boundary\n * @param opts.maxSpectators - The maximum number of spectators allowed in the game.\n * @param opts.emptyLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby isn\'t full yet.\n * @param opts.fullLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby is full.\n * @param opts.gameResetInSecs - The number of seconds to wait before resetting the game after the game finishes.\n * @param opts.mapVotingEnabled - Whether to enable map voting.\n * @param opts.onStart - The function to call when the game starts.\n * @param opts.onFinish - The function to call when the game finishes.\n * @param opts.getRightInfoText - The function to call to get the RightInfoText for the game.\n * @param opts.playerConstructor - The constructor for the player class. This should be a class that extends SessionBasedPlayer\n * @returns The game instance\n */\ndeclare function createGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>>(opts: SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>): SessionBasedGame<TeamInfo, MapInfo, Player>;\n\nexport { SessionBasedGame, SessionBasedPlayer, createGame };\nexport type { BaseMapInfo, BaseTeamInfo, MapSource, SessionBasedGameSetupOptions };\n'
      },
      uO = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: TO.files,
          dependencies: TO.dependencies,
          bundledSource: TO.bundledSource,
          types: TO.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: SO.files,
          dependencies: SO.dependencies,
          bundledSource: SO.bundledSource,
          types: SO.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: HO.files,
          dependencies: HO.dependencies,
          bundledSource: HO.bundledSource,
          types: HO.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: IO.files,
          dependencies: IO.dependencies,
          bundledSource: IO.bundledSource,
          types: IO.types
        }
      };

    function kO(OO) {
      const DO = [],
        MO = new Set,
        TO = OO => {
          if (MO.has(OO)) return;
          const SO = uO[OO];
          if (SO) {
            MO.add(OO);
            for (const OO of SO.dependencies) TO(OO);
            DO.push(OO)
          }
        };
      for (const SO of OO) TO(SO);
      return DO
    }
  },
  42254: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO,
      f: () => uO,
      i: () => IO,
      k: () => HO,
      m: () => aO,
      o: () => QO,
      r: () => EO,
      t: () => zO,
      w: () => gO
    });
    var TO = MO(706);
    const SO = ["quickjs", "ses"];

    function HO(OO) {
      return SO.includes(OO)
    }

    function IO(OO) {
      return OO === TO.d || OO === TO.h
    }

    function uO(OO, DO) {
      return OO === TO.d && DO === TO.h || OO === TO.h && DO === TO.d
    }

    function kO(OO) {
      const DO = TO.h in OO,
        MO = TO.d in OO;
      return DO && MO ? null : DO ? TO.h : MO ? TO.d : null
    }

    function aO(OO, DO, MO) {
      const TO = `${DO}/`;
      return OO.filter((OO => OO.startsWith(TO))).map((OO => [OO, `${MO}/${OO.slice(TO.length)}`]))
    }

    function QO(OO, DO) {
      let MO = 0;
      for (const [TO, SO] of Object.entries(OO)) TO !== DO && (MO += SO.length);
      return MO
    }
    const LO = "@plugins/";

    function gO(OO) {
      return `${LO}${OO}`
    }

    function zO(OO, DO) {
      return `/node_modules/@plugins/${OO}/${DO}`
    }

    function EO(OO) {
      if (!OO.startsWith(LO)) return null;
      const DO = OO.slice(LO.length);
      return function(OO) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(OO)
      }(DO) ? DO : null
    }
  },
  42257: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      e: () => SO,
      i: () => IO,
      l: () => kO,
      o: () => HO
    });
    var TO = MO(4232);
    const SO = 5,
      HO = "[SCHEMATIC]",
      IO = 1024e4;

    function uO(OO) {
      return OO.endsWith(".bloxdschem") && (0, TO.v)(OO.slice(0, -11) + ".ts") && OO.length <= 64
    }

    function kO(OO) {
      return Object.fromEntries(Object.keys(OO).map((OO => [OO, HO])))
    }
  },
  41912: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);