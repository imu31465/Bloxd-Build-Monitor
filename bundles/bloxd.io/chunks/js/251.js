export const id = 251;
export const ids = [251];
export const modules = {
  41186: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => ZO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(5233),
      dO = EO(24),
      BO = EO(2919),
      HO = EO(5024),
      QO = EO(2492),
      hO = EO(21),
      VO = EO(2391),
      tO = EO(41193),
      gO = EO(3875),
      wO = EO(5167),
      bO = EO(4643),
      DO = EO(4633),
      UO = EO(4631),
      RO = EO(6135),
      KO = EO(41199),
      cO = EO(2900),
      FO = EO(2498),
      fO = (EO(41219), EO(1265));

    function GO(OO) {
      for (let EO = OO.length - 1; EO >= 0; EO--) {
        const kO = "string" === typeof(yO = OO[EO]) ? yO : "str" in yO && "string" === typeof yO.str ? yO.str : "";
        if ("" !== kO.trim()) return kO
      }
      var yO;
      return ""
    }

    function ZO(OO) {
      let {
        messages: yO,
        reportedPlayers: EO
      } = OO;
      return (0, fO.jsx)(fO.Fragment, {
        children: yO.map((OO => (0, fO.jsx)(vO, {
          message: OO,
          reportedPlayers: EO
        }, OO.clientChatMsgId)))
      })
    }
    const vO = (0, kO.memo)((function(OO) {
      var yO;
      let {
        message: EO,
        reportedPlayers: LO
      } = OO;
      const ZO = (0, kO.useRef)(null),
        [vO] = (0, kO.useState)(cO.k),
        {
          author: JO
        } = EO,
        pO = null === JO || void 0 === JO ? void 0 : JO.id,
        mO = null !== (yO = null === JO || void 0 === JO ? void 0 : JO.name) && void 0 !== yO ? yO : void 0,
        jO = (0, QO.e)(mO),
        sO = null !== JO && void 0 !== JO && JO.profileEffect ? gO.c[JO.profileEffect] : void 0,
        oO = null !== JO && !JO.local,
        {
          worldCodeLineId: iO
        } = EO,
        lO = (0, FO.h)("hiddenPlayerNames", (OO => (0, wO.m)(oO, mO, OO))),
        TO = null === EO.serverChatMsgId || null === JO ? null : {
          text: GO(EO.content),
          hiddenFromReplay: EO.hiddenFromReplay,
          serverChatMsgId: EO.serverChatMsgId,
          authorId: JO.id
        },
        uO = (0, HO.g)(oO && null !== mO && void 0 !== mO ? mO : null),
        qO = (0, UO.f)(ZO);
      (0, kO.useEffect)((() => () => {
        UO.b.closeIfOwner(ZO)
      }), []);
      const xO = null !== JO && null !== iO,
        NO = [];
      oO && null !== TO && !LO.includes(pO) && NO.push({
        icon: "flag",
        text: xO ? "general:reportPlayer" : "general:report",
        onClick: () => {
          dO.l.Bh("OpenReportMenu", {
            playerEId: pO,
            playerName: mO,
            Rd: TO,
            serverChatMsgId: TO.serverChatMsgId
          })
        }
      }), null !== iO && NO.push({
        icon: "flag",
        text: xO ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          dO.l.Bh("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            Rd: {
              text: (0, nO.b)(EO.content),
              hiddenFromReplay: EO.hiddenFromReplay
            },
            serverChatMsgId: iO
          })
        }
      });
      const IO = oO && void 0 !== mO ? (0, RO.b)(uO, mO, TO) : [];
      return (0, fO.jsxs)("div", {
        ref: ZO,
        className: zO()("MessageWrapper", {
          ChatMsgSelectWrapper: pO,
          Still: vO
        }),
        "data-replay-hidden": EO.hiddenFromReplay ? "" : void 0,
        onContextMenu: lO ? OO => {
          (0, bO.g)(ZO, OO, {
            ...(0, wO.i)(pO, mO),
            showLocation: !1,
            status: null,
            extraActions: NO,
            moderationActions: (0, KO.b)(mO),
            friendRequestSource: "chat"
          }, hO.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: lO ? OO => {
          (0, DO.e)(OO, (() => (0, wO.i)(pO, mO).playerSocialPreview))
        } : void 0,
        children: [sO && (0, fO.jsx)(sO, {
          className: "ChatMessageBackground",
          simple: !0
        }), (oO || null !== iO) && !qO && (0, fO.jsx)(tO.c, {
          className: "ChatFloatingActions",
          triggerElementRef: ZO,
          options: [...NO.map((OO => {
            let {
              icon: yO,
              text: EO,
              onClick: kO
            } = OO;
            return {
              icon: yO,
              text: EO,
              onPointerDown: kO
            }
          })), ...IO, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: OO => {
              (0, BO.n)(mO, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: lO && "blocked" !== uO
          }]
        }), (0, fO.jsx)(VO.b, {
          text: EO.content,
          friendBadgeFor: jO ? mO : void 0
        }, EO.clientChatMsgId)]
      }, EO.clientChatMsgId)
    }))
  },
  41514: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      CodeEditor: () => sk
    });
    var kO = EO(58),
      LO = EO(24),
      zO = EO(1759),
      nO = EO(399),
      dO = EO(2436),
      BO = EO(41522),
      HO = EO(2498),
      QO = EO(3244),
      hO = EO(1286),
      VO = EO(1431),
      tO = EO(6501),
      gO = EO(4082),
      wO = EO(1768),
      bO = EO(92),
      DO = EO(2407),
      UO = EO(1772),
      RO = EO(1230),
      KO = EO.n(RO),
      cO = EO(1358),
      FO = EO(393),
      fO = EO(709),
      GO = EO(4074),
      ZO = EO(41551),
      vO = EO(699),
      JO = EO(40599),
      pO = EO(404),
      mO = EO(1674),
      jO = EO(1637),
      sO = EO(1631),
      oO = EO(4028),
      iO = EO(1238),
      lO = EO(1265);

    function TO(OO) {
      let {
        peers: yO
      } = OO;
      const [EO, LO] = (0, kO.useState)(null), zO = (0, HO.k)("players"), nO = (0, kO.useRef)(yO);
      (yO.length > 0 || !iO.b) && (nO.current = yO);
      const dO = nO.current;
      return 0 === dO.length && iO.b ? null : (0, lO.jsx)("div", {
        className: "CodeEditorPresence",
        children: dO.map((OO => {
          var yO, kO;
          const nO = null !== (yO = null === (kO = zO.byId[OO.playerId]) || void 0 === kO ? void 0 : kO.cosmetics) && void 0 !== yO ? yO : {};
          return (0, lO.jsxs)("div", {
            className: KO()("PresenceIcon", {
              Viewer: !OO.isEditor
            }),
            style: {
              backgroundColor: OO.colour
            },
            onMouseEnter: () => {
              LO(OO.playerId)
            },
            onMouseLeave: () => {
              LO(null)
            },
            children: [(0, lO.jsx)(oO.d, {
              cosmetics: nO
            }), EO === OO.playerId && (0, lO.jsx)("div", {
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
    var uO = EO(1048),
      qO = EO(41539),
      xO = EO(41193),
      NO = EO(41556);

    function IO(OO) {
      const yO = OO.split("/"),
        EO = [];
      for (let kO = 1; kO < yO.length; kO++) EO.push(yO.slice(0, kO).join("/"));
      return EO
    }

    function YO(OO) {
      return OO.slice(OO.lastIndexOf("/") + 1)
    }
    var XO = EO(41547);
    const aO = (0, kO.memo)((function(OO) {
      var yO;
      let {
        files: EO,
        activePath: LO,
        canEdit: zO,
        directoryLinked: nO,
        pluginNames: dO,
        activePluginName: BO,
        activePluginFile: HO,
        onSelect: QO,
        onSelectPlugin: hO,
        onCreate: VO,
        onRename: tO,
        onRenameFolder: gO,
        onDelete: bO,
        onToggleDirectorySync: DO,
        schematics: UO,
        onManageSchematic: RO
      } = OO;
      const {
        t: KO
      } = (0, cO.B)(), FO = null !== (yO = (0, ZO.e)(EO)) && void 0 !== yO ? yO : fO.g, vO = Object.keys(EO), [pO, jO] = (0, kO.useState)((() => new Set)), oO = function(OO, yO, EO) {
        const kO = {
          folders: new Map,
          files: []
        };
        for (const nO of OO) {
          if (nO === yO) continue;
          let OO = kO;
          for (const yO of IO(nO)) {
            let EO = OO.folders.get(yO);
            EO || (EO = {
              folders: new Map,
              files: []
            }, OO.folders.set(yO, EO)), OO = EO
          }
          OO.files.push(nO)
        }
        const LO = [];
        OO.includes(yO) && LO.push({
          kind: "file",
          path: yO,
          name: YO(yO),
          depth: 0
        });
        const zO = (OO, yO) => {
          const kO = [...OO.folders.entries()].sort(((OO, yO) => {
            let [EO] = OO, [kO] = yO;
            return EO.localeCompare(kO)
          }));
          for (const [nO, dO] of kO) {
            const OO = EO.has(nO);
            LO.push({
              kind: "folder",
              path: nO,
              name: YO(nO),
              depth: yO,
              collapsed: OO
            }), OO || zO(dO, yO + 1)
          }
          OO.files.sort(((OO, yO) => OO.localeCompare(yO)));
          for (const EO of OO.files) LO.push({
            kind: "file",
            path: EO,
            name: YO(EO),
            depth: yO
          })
        };
        return zO(kO, 0), LO
      }(vO, FO, pO);
      (0, kO.useEffect)((() => {
        jO((OO => {
          const yO = new Set(OO);
          let EO = !1;
          for (const kO of IO(LO)) EO = yO.delete(kO) || EO;
          return EO ? yO : OO
        }))
      }), [LO]);
      const iO = vO.length >= JO.H,
        TO = (OO, yO) => {
          if (OO.length > GO.w) return `Path must be at most ${GO.w} characters`;
          if (!(0, GO.s)(OO)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === OO) return "index.d.ts cannot be the world-code entry";
          const kO = !!yO && (0, ZO.i)(yO, OO);
          if (yO && (0, ZO.j)(yO) && !kO) return `Cannot rename ${yO} (only swapping ${fO.g} and ${fO.i} is allowed)`;
          if (OO in EO) return "A file with that path already exists";
          if ((0, ZO.j)(OO) && !kO) {
            if ((OO === fO.g ? fO.i : fO.g) in EO) return `World code cannot have both ${fO.g} and ${fO.i}`
          }
          return null
        },
        uO = OO => {
          sO.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === OO ? void 0 : `${OO}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${XO.b}`,
            validate: OO => TO(OO)
          }).getResult().then((OO => {
            "notificationTornDown" !== OO && null !== OO && "submit" === OO.type && VO(OO.value)
          }))
        },
        xO = OO => {
          sO.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: OO,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${XO.b}`,
            validate: yO => yO === OO ? "That is already the file's path" : TO(yO, OO)
          }).getResult().then((yO => {
            "notificationTornDown" !== yO && null !== yO && "submit" === yO.type && tO(OO, yO.value)
          }))
        },
        aO = OO => {
          const yO = OO => OO.replace(/\/+$/, "");
          sO.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: OO,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${XO.b}`,
            validate: EO => {
              const kO = yO(EO);
              if (kO === OO) return "That is already the folder's path";
              for (const [yO, LO] of(0, ZO.n)(vO, OO, kO)) {
                const OO = TO(LO, yO);
                if (null !== OO) return OO
              }
              return null
            }
          }).getResult().then((EO => {
            "notificationTornDown" !== EO && null !== EO && "submit" === EO.type && gO(OO, yO(EO.value))
          }))
        },
        CO = OO => {
          sO.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: OO
              }
            },
            confirmText: "general:delete",
            destructive: !0,
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: XO.b
          }).getResult().then((yO => {
            !0 === yO && bO(OO)
          }))
        };
      return (0, lO.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, lO.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, lO.jsx)("span", {
            children: "Files"
          }), zO && !iO && (0, lO.jsx)(wO.o, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              uO()
            },
            children: (0, lO.jsx)(mO.c, {
              name: "plus"
            })
          })]
        }), (0, lO.jsxs)("div", {
          className: "FileTreeList",
          children: [oO.map((OO => {
            const yO = OO.path;
            if ("folder" === OO.kind) return (0, lO.jsx)(rO, {
              path: yO,
              name: OO.name,
              depth: OO.depth,
              collapsed: OO.collapsed,
              onToggle: () => {
                var OO;
                OO = yO, jO((yO => {
                  const EO = new Set(yO);
                  return EO.delete(OO) || EO.add(OO), EO
                }))
              },
              canCreate: zO && !iO,
              canRename: zO,
              onCreate: uO,
              onRename: aO
            }, `folder:${yO}`);
            const kO = (0, ZO.j)(yO),
              nO = fO.g in EO && fO.i in EO,
              dO = !kO || nO,
              HO = null === BO && yO === LO;
            return (0, lO.jsx)(AO, {
              path: yO,
              label: OO.name,
              depth: OO.depth,
              isActive: HO,
              canRename: zO,
              onSelect: QO,
              onRename: xO,
              onDelete: CO,
              canDelete: dO && zO
            }, yO)
          })), (0, lO.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, lO.jsxs)("span", {
              children: ["Schematics (", Object.keys(UO).length, "/", NO.g, ")"]
            }), zO && (0, lO.jsx)(wO.o, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(UO).length >= NO.g,
              onClick: () => {
                RO("")
              },
              children: (0, lO.jsx)(mO.c, {
                name: "plus"
              })
            })]
          }), Object.keys(UO).sort().map((OO => (0, lO.jsx)(AO, {
            path: OO,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: RO
          }, OO))), dO.length > 0 && (0, lO.jsxs)(lO.Fragment, {
            children: [(0, lO.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, lO.jsx)("span", {
                children: "Plugins"
              })
            }), dO.map((OO => {
              var yO;
              const EO = qO.h[OO],
                kO = Object.keys(null !== (yO = null === EO || void 0 === EO ? void 0 : EO.files) && void 0 !== yO ? yO : {
                  "index.ts": ""
                }).sort(((OO, yO) => "index.ts" === OO ? -1 : "index.ts" === yO ? 1 : OO.localeCompare(yO)));
              return (0, lO.jsxs)("div", {
                children: [(0, lO.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, ZO.w)(OO)
                }), kO.map((yO => (0, lO.jsx)(AO, {
                  path: yO,
                  nested: !0,
                  isActive: BO === OO && HO === yO,
                  canRename: !1,
                  onSelect: () => {
                    hO(OO, yO)
                  },
                  canDelete: !1
                }, yO)))]
              }, OO)
            }))]
          })]
        }), (0, lO.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, lO.jsx)(wO.d, {
            className: "FileTreeFooterButton",
            onClick: DO,
            children: KO(nO ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function CO(OO) {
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

    function PO(OO) {
      let {
        depth: yO
      } = OO;
      return (0, lO.jsx)(lO.Fragment, {
        children: Array.from({
          length: yO
        }, ((OO, yO) => (0, lO.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": yO
          }
        }, yO)))
      })
    }

    function rO(OO) {
      let {
        path: yO,
        name: EO,
        depth: kO,
        collapsed: LO,
        onToggle: zO,
        canCreate: nO,
        canRename: dO,
        onCreate: BO,
        onRename: HO
      } = OO;
      const QO = [];
      nO && QO.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          BO(yO)
        }
      }), dO && QO.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          HO(yO)
        }
      });
      const hO = CO(kO);
      return (0, lO.jsxs)("div", {
        className: KO()("FileTreeItem FileTreeFolder", hO.className),
        style: hO.style,
        children: [(0, lO.jsx)(PO, {
          depth: kO
        }), (0, lO.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !LO,
          onClick: zO,
          children: [(0, lO.jsx)(mO.c, {
            className: "FileTreeFolderCaret",
            name: LO ? "caret-right" : "caret-down"
          }), (0, lO.jsx)(mO.c, {
            className: "FileTreeFolderIcon",
            name: LO ? "folder" : "folder-open"
          }), EO]
        }), (0, lO.jsx)(WO, {
          path: yO,
          actions: QO
        })]
      })
    }

    function WO(OO) {
      let {
        path: yO,
        actions: EO
      } = OO;
      const LO = (0, kO.useRef)(null);
      return 0 === EO.length ? null : (0, lO.jsxs)("div", {
        ref: LO,
        className: "FileTreeItemActions",
        children: [(0, lO.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${yO}`,
          children: (0, lO.jsx)(mO.c, {
            name: "ellipsis"
          })
        }), (0, lO.jsx)(xO.c, {
          triggerElementRef: LO,
          options: EO
        })]
      })
    }

    function AO(OO) {
      let {
        path: yO,
        label: EO = yO,
        depth: kO = 0,
        isActive: LO,
        canRename: zO,
        onSelect: nO,
        onRename: dO,
        onDelete: BO,
        canDelete: HO,
        nested: QO
      } = OO;
      const hO = [];
      zO && dO && hO.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          dO(yO)
        }
      }), HO && BO && hO.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          BO(yO)
        }
      });
      const VO = CO(kO);
      return (0, lO.jsxs)("div", {
        className: KO()("FileTreeItem", VO.className, {
          Active: LO,
          Nested: QO
        }),
        style: VO.style,
        children: [(0, lO.jsx)(PO, {
          depth: kO
        }), (0, lO.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: EO === yO ? void 0 : yO,
          onClick: () => {
            nO(yO)
          },
          children: EO
        }), (0, lO.jsx)(WO, {
          path: yO,
          actions: hO
        })]
      })
    }
    async function eO(OO) {
      const yO = (0, ZO.e)(OO);
      if (!yO || "" === OO[yO].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: kO
      } = await Promise.all([EO.e(355), EO.e(356)]).then((() => EO(54815)));
      return (0, qO.e)(kO(OO))
    }
    var SO = EO(41564),
      MO = EO(692),
      Oy = EO(1461);

    function yy(OO, yO) {
      const EO = Object.keys(OO),
        kO = Object.keys(yO);
      if (EO.length !== kO.length) return !1;
      for (const LO of EO)
        if (!(LO in yO) || OO[LO] !== yO[LO]) return !1;
      return !0
    }

    function Ey(OO, yO) {
      const EO = [],
        kO = [],
        LO = [];
      for (const zO of Object.keys(yO)) zO in OO ? OO[zO] !== yO[zO] && LO.push(zO) : EO.push(zO);
      for (const zO of Object.keys(OO)) zO in yO || kO.push(zO);
      return EO.sort(), kO.sort(), LO.sort(), {
        creates: EO,
        deletes: kO,
        updates: LO
      }
    }

    function ky(OO, yO) {
      var EO;
      const kO = {
          ...OO
        },
        LO = (0, ZO.e)(yO),
        zO = (0, ZO.e)(kO);
      if (fO.g in kO && fO.i in kO) {
        const OO = null !== LO && void 0 !== LO ? LO : fO.i,
          EO = OO === fO.g ? fO.i : fO.g;
        var nO;
        if (!(OO in kO)) kO[OO] = null !== (nO = yO[OO]) && void 0 !== nO ? nO : "";
        return delete kO[EO], kO
      }
      var dO;
      return LO && !(LO in kO) ? (zO || (kO[LO] = null !== (dO = yO[LO]) && void 0 !== dO ? dO : ""), kO) : (zO || LO || (kO[fO.g] = null !== (EO = kO[fO.g]) && void 0 !== EO ? EO : "", delete kO[fO.i]), kO)
    }

    function Ly(OO, yO) {
      const EO = (0, ZO.e)(yO),
        kO = fO.g in yO && fO.i in yO;
      return OO.filter((OO => !(0, ZO.j)(OO) || (!!kO || EO !== OO)))
    }
    async function zy(OO, yO, kO) {
      const LO = OO.getLobbyFiles(),
        zO = (0, JO.n)(kO, (0, ZO.q)(LO, yO)),
        nO = await OO.ensureJoined(yO),
        BO = (0, GO.x)(nO.docKey);
      if (nO.doc === zO) return;
      for (let EO = 0; EO < 100; EO++) {
        const EO = OO.getCollabSnapshot();
        if (EO && (0, GO.x)(EO.docKey) === BO && OO.getActivePath() === yO) {
          if (OO.replaceActiveDoc(BO, zO)) return;
          await (0, MO.I)(40)
        } else await (0, MO.I)(40)
      }
      const {
        ChangeSet: HO
      } = await EO.e(351).then((() => EO(54431))), VO = OO.getCollabSnapshot(), tO = VO && (0, GO.x)(VO.docKey) === BO ? VO : nO;
      await async function(OO, yO, EO, kO) {
        const LO = OO.of({
            from: 0,
            to: EO.length,
            insert: kO
          }, EO.length),
          zO = JSON.stringify([{
            clientID: yO.clientID,
            changes: LO.toJSON()
          }]),
          nO = (0, GO.x)(yO.docKey);
        zO.length <= GO.g ? dO.gameBridge.send("sendCodeCollab", {
          gz: GO.d.Push,
          wz: nO,
          bz: yO.version,
          Rz: zO
        }) : await (0, hO.postJsonWithMetricsCookiesAndJsonResponse)(`${yO.httpConfig.gsUrl}/code/collab-push`, QO.n["collab-push"].toBuffer({
          gameNameWithVariation: yO.httpConfig.gameNameWithVariation,
          lobbyName: yO.httpConfig.lobbyName,
          docKey: nO,
          version: yO.version,
          updates: zO
        }), {
          retries: 0
        })
      }(HO, tO, tO.doc, zO)
    }
    class ny {
      constructor(OO) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = OO
      }
      async writeLobbyFiles(OO) {
        const yO = {
            ...this.bridge.getLobbyFiles()
          },
          EO = {
            ...yO
          };
        for (const {
            path: zO,
            text: nO
          }
          of OO) EO[zO] = nO;
        if (!OO.every((OO => {
            let {
              path: yO,
              text: kO
            } = OO;
            return (0, JO.n)(kO, (0, ZO.q)(EO, yO)) === kO
          }))) return !1;
        const kO = [];
        try {
          for (const {
              path: yO,
              text: EO
            }
            of OO) kO.push(yO), yO in this.bridge.getLobbyFiles() || (this.bridge.createFile(yO, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(yO, !0)), await zy(this.bridge, yO, EO)
        } catch (LO) {
          for (const OO of kO) OO in yO ? await zy(this.bridge, OO, yO[OO]).catch((yO => {
            console.error("World Code AI: couldn't put back", OO, yO)
          })) : this.bridge.deleteFile(OO);
          throw LO
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const OO = await (0, SO.w)(this.bridge.getStorageKey());
        return !!OO && (this.handle = OO, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(OO), !0)
      }
      async unlinkFolder() {
        const OO = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, SO.e)(OO), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const OO = this.bridge.getStorageKey(),
          yO = await (0, SO.v)(OO);
        return !!yO && (!!await (0, SO.m)(yO, "readwrite") && (this.handle = yO, this.linked = !0, await (0, SO.F)(OO, yO), await this.scaffoldLocalTypes(yO), !0))
      }
      scaffoldLocalTypes(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const kO = (await eO(yO)).map((OO => qO.h[OO])),
              LO = kO.map((OO => {
                var yO;
                return `${OO.name}:${Object.keys(null!==(yO=null===OO||void 0===OO?void 0:OO.files)&&void 0!==yO?yO:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === LO) return;
            const {
              ensureLocalBloxdTypes: zO
            } = await Promise.all([EO.e(116), EO.e(353), EO.e(359)]).then((() => EO(54818)));
            await zO(OO, kO), this.scaffoldedPluginNamesKey = LO
          } catch (kO) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", kO)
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
      async onDocTextChanged(OO, yO) {
        if (!this.handle) return;
        const EO = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [OO]: yO
        })];
        this.running && (this.pendingDocText.set(OO, yO), EO.push(this.flushDocTextToDisk())), await Promise.all(EO)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const OO = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const yO = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [EO, kO] of yO) this.lastSynced[EO] !== kO && (await (0, SO.L)(OO, EO, kO), this.lastSynced = {
              ...this.lastSynced,
              [EO]: kO
            })
          }
        } catch (yO) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", yO), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, SO.z)(this.handle))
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
            if (!await (0, SO.m)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const yO = this.bridge.getLobbyFiles(),
              EO = await (0, SO.z)(this.handle);
            for (const OO of Object.keys(yO).filter(NO.c)) {
              if (EO[OO] === SO.r) return void this.bridge.setMessage(`Move ${OO} outside the linked folder before syncing its placeholder.`, "warning");
              EO[OO] = NO.m
            }
            if (yy(EO, yO)) {
              for (const OO of Object.keys(yO).filter(NO.c)) await (0, SO.L)(this.handle, OO, NO.m);
              return this.lastSynced = {
                ...EO
              }, void this.beginWatch()
            }
            const kO = await this.promptReconcile(function(OO) {
              return null !== (0, ZO.e)(OO)
            }(EO));
            if ("unlink" === kO) return void await this.unlinkFolder();
            if ("dismissed" === kO) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === kO) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(EO);
                for (const OO of Object.keys(yO).filter(NO.c)) await (0, SO.L)(this.handle, OO, NO.m);
                this.lastSynced = {
                  ...await (0, SO.z)(this.handle)
                }
              } else await (0, SO.O)(this.handle, yO), this.lastSynced = {
                ...yO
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
        return await new Promise((yO => {
          const EO = [{
              choice: "local",
              Button: wO.d,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: wO.d,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: wO.d,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            kO = (0, lO.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, lO.jsx)(Oy.c, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, lO.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: OO ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, lO.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: EO.filter((yO => "local" !== yO.choice || OO)).map((OO => {
                  let {
                    choice: EO,
                    Button: kO,
                    labelKey: zO,
                    descriptionKey: nO
                  } = OO;
                  return (0, lO.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, lO.jsx)(kO, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (OO => {
                          LO.tearDownNotification(), yO(OO)
                        })(EO)
                      },
                      children: this.bridge.t(`codeEditor:${zO}`)
                    }), (0, lO.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${nO}`)
                    })]
                  }, EO)
                }))
              })]
            }),
            LO = sO.NotificationProvider.showCustomPopup({
              body: kO,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: XO.b
            });
          LO.getResult().then((OO => {
            "notificationTornDown" === OO && yO("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, SO.H)(this.handle, (OO => {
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
        const yO = this.bridge.getLobbyFiles();
        let EO = ky(OO, this.lastSynced);
        for (const zO in yO)
          if ((0, NO.c)(zO) && EO[zO] === SO.r) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const kO = Object.keys(EO).filter((OO => (0, NO.c)(OO) && !(OO in yO)));
        kO.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const zO of Object.keys(yO).filter(NO.c))(zO in EO || kO.length > 0 || !(zO in this.lastSynced)) && (EO[zO] = NO.m);
        if (!yy(EO, OO)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(OO, EO), EO = ky(await (0, SO.z)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!yy(EO, this.lastSynced)) {
          this.applying = !0;
          try {
            const OO = Ey(this.lastSynced, EO);
            if (await this.pushDiskDeltaToLobby(EO, yO), null !== this.lastLobbySeen)
              for (const EO of [...OO.creates, ...OO.updates, ...OO.deletes])(0, NO.c)(EO) || (EO in yO ? this.lastLobbySeen[EO] = yO[EO] : delete this.lastLobbySeen[EO]);
            this.lastSynced = {
              ...EO
            }
          } catch (LO) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", LO), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(OO, yO) {
        if (this.handle) {
          for (const EO of Object.keys(OO)) EO in yO || await (0, SO.A)(this.handle, EO);
          for (const [EO, kO] of Object.entries(yO)) OO[EO] !== kO && await (0, SO.L)(this.handle, EO, kO)
        }
      }
      async applyRemoteTreeToDisk(OO) {
        if (!this.handle) return;
        const yO = this.lastLobbySeen;
        if (null === yO) return void(this.lastLobbySeen = {
          ...OO
        });
        const EO = Object.keys(OO).filter((EO => yO[EO] !== OO[EO])),
          kO = Object.keys(yO).filter((yO => !(yO in OO)));
        if (0 !== EO.length || 0 !== kO.length) {
          this.applying = !0;
          try {
            for (const yO of [...kO, ...EO]) try {
              if (yO in OO) await (0, SO.L)(this.handle, yO, OO[yO]), this.lastSynced = {
                ...this.lastSynced,
                [yO]: OO[yO]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [yO]: OO[yO]
              };
              else {
                await (0, SO.A)(this.handle, yO);
                const OO = {
                  ...this.lastSynced
                };
                delete OO[yO], this.lastSynced = OO;
                const EO = {
                  ...this.lastLobbySeen
                };
                delete EO[yO], this.lastLobbySeen = EO
              }
            } catch (LO) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", LO), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(OO, yO) {
        const EO = function(OO, yO) {
          const EO = (0, ZO.e)(OO),
            kO = (0, ZO.e)(yO);
          return EO && kO && EO !== kO ? {
            from: EO,
            to: kO
          } : null
        }(OO, yO);
        return !!EO && (this.bridge.renameFile(EO.from, EO.to), await this.bridge.waitForLobbyPath(EO.to, !0), !0)
      }
      async applyLocalTreeToLobby(OO) {
        var yO;
        const EO = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), OO);
        const kO = this.bridge.getLobbyFiles(),
          LO = Ey(kO, OO),
          zO = Ly(LO.deletes, kO);
        for (const HO of LO.creates)(0, NO.c)(HO) || (this.bridge.createFile(HO, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(HO, !0));
        for (const HO of zO)(0, NO.c)(HO) || (this.bridge.deleteFile(HO), await this.bridge.waitForLobbyPath(HO, !1));
        if (!(0, ZO.e)(this.bridge.getLobbyFiles()) && !(0, ZO.e)(OO)) {
          if (this.bridge.createFile(fO.g, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(fO.g, !0), !this.handle) return;
          await (0, SO.L)(this.handle, fO.g, ""), OO = {
            ...OO,
            [fO.g]: ""
          }
        }
        const nO = this.bridge.getLobbyFiles();
        for (const HO of Object.keys(OO))(0, NO.c)(HO) || nO[HO] !== OO[HO] && await zy(this.bridge, HO, OO[HO]);
        const dO = this.bridge.getLobbyFiles(),
          BO = EO in dO ? EO : null !== (yO = (0, ZO.e)(dO)) && void 0 !== yO ? yO : fO.g;
        await this.bridge.ensureJoined(BO)
      }
      async pushDiskDeltaToLobby(OO, yO) {
        const EO = this.bridge.getActivePath(),
          kO = await this.renameLobbyEntryIfSwitched(yO, OO) ? this.bridge.getLobbyFiles() : yO,
          LO = Ey(this.lastSynced, OO),
          zO = Ly(LO.deletes, kO).filter((OO => OO in kO));
        for (const nO of LO.creates)(0, NO.c)(nO) || (nO in this.bridge.getLobbyFiles() || (this.bridge.createFile(nO, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(nO, !0)), await zy(this.bridge, nO, OO[nO]));
        for (const nO of zO)(0, NO.c)(nO) ? await this.bridge.deleteSchematic(nO) : (this.bridge.deleteFile(nO), await this.bridge.waitForLobbyPath(nO, !1));
        for (const nO of LO.updates)(0, NO.c)(nO) || await zy(this.bridge, nO, OO[nO]);
        EO in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== EO && await this.bridge.ensureJoined(EO)
      }
    }
    var dy = EO(1363);

    function By() {
      const {
        websocketUrl: OO,
        gameNameWithVariation: yO,
        lobbyName: EO
      } = dO.gameBridge.latest("connectedGame");
      return {
        gsUrl: dy.clientSideServerUrls.getHttpUrlFromWebSocketUrl(OO),
        gameNameWithVariation: yO,
        lobbyName: EO
      }
    }
    async function Hy(OO) {
      const {
        gsUrl: yO,
        gameNameWithVariation: EO,
        lobbyName: kO
      } = By();
      return await (0, hO.postBinaryWithMetricsCookiesAndCustomResponse)(`${yO}/code/schematics`, QO.Ic.schematics.toBuffer({
        gameNameWithVariation: EO,
        lobbyName: kO,
        request: JSON.stringify(OO)
      }), {
        retries: 0
      }, hO.HttpPayloadType.json)
    }
    var Qy = EO(685),
      hy = EO(2086),
      Vy = EO(37479);

    function ty(OO) {
      let {
        path: yO,
        revision: EO
      } = OO;
      const [LO, zO] = (0, kO.useState)(""), [nO, dO] = (0, kO.useState)(!1), [BO, HO] = (0, kO.useState)(0);
      return (0, kO.useEffect)((() => {
        let OO = !1;
        return zO(""), dO(!1), Hy({
          action: "preview",
          path: yO
        }).then((yO => {
          OO || zO(`data:image/webp;base64,${yO.previewBase64}`)
        })).catch((yO => {
          console.error("Could not load schematic preview", yO), OO || dO(!0)
        })), () => {
          OO = !0
        }
      }), [yO, EO, BO]), (0, lO.jsxs)("div", {
        className: "SchematicPreview",
        children: [LO && (0, lO.jsx)("img", {
          src: LO,
          alt: `Preview of ${yO}`
        }), !LO && !nO && (0, lO.jsx)(UO.d, {
          loaderType: "Secondary"
        }), nO && (0, lO.jsxs)(lO.Fragment, {
          children: [(0, lO.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, lO.jsx)(wO.d, {
            onClick: () => {
              HO(BO + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var gy = EO(5651);

    function wy(OO) {
      var yO;
      let {
        initialPath: EO,
        onChanged: LO,
        onClose: zO
      } = OO;
      const nO = "" === EO,
        [dO, BO] = (0, kO.useState)(null),
        [HO, QO] = (0, kO.useState)(EO),
        [VO, tO] = (0, kO.useState)(!1),
        [gO, bO] = (0, kO.useState)(!1),
        [DO, UO] = (0, kO.useState)(null),
        [RO, KO] = (0, kO.useState)(!1),
        [cO, FO] = (0, kO.useState)(""),
        fO = (0, kO.useRef)(null),
        GO = (0, kO.useRef)(!1),
        ZO = (0, kO.useRef)(!0);
      (0, kO.useEffect)((() => (ZO.current = !0, Hy({
        action: "state"
      }).then((OO => {
        ZO.current && BO(OO)
      })).catch((OO => {
        console.error("Could not load schematic assets", OO), ZO.current && FO("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        ZO.current = !1
      })), []);
      const vO = null === dO || void 0 === dO ? void 0 : dO.assets[EO],
        JO = Object.keys(null !== (yO = null === dO || void 0 === dO ? void 0 : dO.assets) && void 0 !== yO ? yO : {}).length,
        pO = HO.trim(),
        mO = pO ? (0, NO.c)(pO) ? null !== dO && void 0 !== dO && dO.assets[pO] && (nO || pO !== EO) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        jO = !!pO && !mO && (nO ? JO < NO.g : pO !== EO),
        sO = RO || !dO;
      async function oO(OO) {
        if (!GO.current && ZO.current) {
          GO.current = !0, KO(!0), FO("");
          try {
            const yO = await Hy({
              ...OO,
              expectedRevision: dO.revision
            });
            LO(yO), ZO.current && zO()
          } catch (EO) {
            var yO;
            if (console.error("Schematic asset operation failed", EO), ZO.current) FO(EO instanceof Qy.b ? null !== (yO = EO.errorMessageForUser) && void 0 !== yO ? yO : EO.message : String(EO));
            try {
              const OO = await Hy({
                action: "state"
              });
              LO(OO), ZO.current && BO(OO)
            } catch (kO) {
              console.error("Could not refresh schematic assets", kO)
            }
          } finally {
            GO.current = !1, ZO.current && KO(!1)
          }
        }
      }
      return (0, lO.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, lO.jsx)(Oy.c, {
          children: nO ? "New schematic" : VO ? "Rename schematic" : "Schematic"
        }), cO && (0, lO.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: cO
        }), !dO && !cO && (0, lO.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, lO.jsxs)("fieldset", {
          disabled: sO,
          children: [nO || VO ? (0, lO.jsxs)("label", {
            className: "SchematicField",
            children: [(0, lO.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, lO.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, lO.jsx)(hy.d, {
                className: "InputGenericPopupInput",
                defaultValue: EO,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: QO
              }, VO ? "rename" : "create")
            })]
          }) : (0, lO.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: EO
          }), (nO || VO) && mO && (0, lO.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: mO
          }), nO ? (0, lO.jsxs)(lO.Fragment, {
            children: [JO >= NO.g && (0, lO.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", NO.g, " maximum)."]
            }), gO ? (0, lO.jsxs)(lO.Fragment, {
              children: [(0, lO.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, lO.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": sO || !jO,
                children: (0, lO.jsx)(Vy.c, {
                  loading: null === DO,
                  schematics: null !== DO && void 0 !== DO ? DO : [],
                  disableAutoExport: !0,
                  onSchematicPicked: OO => {
                    !sO && jO && oO({
                      action: "profile",
                      path: pO,
                      schematicId: OO.schematicId
                    })
                  }
                })
              }), (0, lO.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, lO.jsx)(wO.d, {
                  className: "InputGenericPopupButton",
                  disabled: sO,
                  onClick: () => {
                    bO(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, lO.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, lO.jsx)(wO.d, {
                className: "InputGenericPopupButton",
                disabled: sO || !jO,
                onClick: () => {
                  (0, gy.f)(fO.current)
                },
                children: "Upload Schematic"
              }), (0, lO.jsx)(wO.d, {
                className: "InputGenericPopupButton",
                disabled: sO || !jO,
                onClick: () => {
                  !async function() {
                    if (bO(!0), FO(""), !DO) try {
                      const OO = await (0, hO.postJsonWithMetricsCookiesAndJsonResponse)(`${dy.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      ZO.current && UO(OO)
                    } catch (OO) {
                      console.error("Could not load profile schematics", OO), ZO.current && (bO(!1), FO("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, lO.jsx)("input", {
              ref: fO,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: OO => {
                var yO;
                const EO = null === (yO = OO.target.files) || void 0 === yO ? void 0 : yO[0];
                if (OO.target.value = "", !EO) return;
                if (EO.size > NO.j) return void FO("The schematic file is too large.");
                const kO = pO;
                KO(!0);
                const LO = new FileReader;
                LO.onload = () => {
                  oO({
                    action: "upload",
                    path: kO,
                    base64: String(LO.result).split(",")[1]
                  })
                }, LO.onerror = () => {
                  console.error("Could not read schematic file", LO.error), ZO.current && (KO(!1), FO("Could not read the selected file."))
                }, LO.readAsDataURL(EO)
              }
            })]
          }) : vO ? (0, lO.jsxs)(lO.Fragment, {
            children: [!VO && (0, lO.jsx)(ty, {
              path: EO,
              revision: dO.revision
            }), !VO && (0, lO.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(vO.byteSize / 1024), " KB \xb7 ", vO.dimensions.join(" \xd7 "), " blocks"]
            }), (0, lO.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: VO ? (0, lO.jsxs)(lO.Fragment, {
                children: [(0, lO.jsx)(wO.d, {
                  className: "InputGenericPopupButton",
                  disabled: sO || !jO,
                  onClick: () => {
                    oO({
                      action: "rename",
                      path: EO,
                      newPath: pO
                    })
                  },
                  children: "Rename"
                }), (0, lO.jsx)(wO.d, {
                  className: "InputGenericPopupButton",
                  disabled: sO,
                  onClick: () => {
                    tO(!1), QO(EO)
                  },
                  children: "Cancel"
                })]
              }) : (0, lO.jsxs)(lO.Fragment, {
                children: [(0, lO.jsx)(wO.d, {
                  className: "InputGenericPopupButton",
                  disabled: sO,
                  onClick: () => {
                    tO(!0)
                  },
                  children: "Rename"
                }), (0, lO.jsx)(wO.N, {
                  className: "InputGenericPopupButton",
                  disabled: sO,
                  onClick: () => {
                    oO({
                      action: "remove",
                      path: EO
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : dO && (0, lO.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function by(OO) {
      if ("string" !== typeof OO) return null;
      try {
        const yO = JSON.parse(OO);
        return (0, ZO.m)(null === yO || void 0 === yO ? void 0 : yO.worldCodeEngine) && "boolean" === typeof yO.engineLocked && function(OO) {
          if (null === OO) return !0;
          const yO = null === OO || void 0 === OO ? void 0 : OO.location;
          return "string" === typeof(null === OO || void 0 === OO ? void 0 : OO.reason) && (null === yO || "string" === typeof(null === yO || void 0 === yO ? void 0 : yO.path) && Number.isInteger(yO.line))
        }(yO.fallback) ? yO : (console.error("[CodeCollab] Malformed engine settings", OO), null)
      } catch (yO) {
        return console.error("[CodeCollab] Failed to parse engine settings", yO), null
      }
    }

    function Dy(OO) {
      let {
        length: yO,
        worldCodeOtherFilesLength: EO
      } = OO;
      const {
        t: kO,
        selectedLanguage: LO
      } = (0, cO.B)(), zO = void 0 !== EO, nO = zO ? (BO = EO, (dO = yO) >= (0, JO.F)(BO) ? "full" : dO + BO >= 48e4 ? "counter" : "none") : function(OO) {
        return OO >= JO.g ? "full" : OO >= 3e4 ? "counter" : "none"
      }(yO);
      var dO, BO;
      const HO = "full" === nO ? zO ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        QO = (0, cO.q)(LO.code, HO),
        hO = (zO ? JO.J : JO.g).toLocaleString(QO),
        VO = zO ? yO + EO : yO;
      return (0, lO.jsxs)(lO.Fragment, {
        children: ["counter" === nO && (0, lO.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: kO(HO, {
            length: VO.toLocaleString(QO),
            max: hO
          })
        }), (0, lO.jsx)("div", {
          className: "full" === nO ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === nO && kO(HO, {
            max: hO
          })
        })]
      })
    }

    function Uy(OO) {
      let {
        fallback: yO,
        onGoToLine: EO
      } = OO;
      const {
        t: kO
      } = (0, cO.B)(), {
        location: LO
      } = yO;
      return (0, lO.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [kO("codeEditorEngine:notice", {
          reason: yO.reason
        }), LO && (0, lO.jsxs)(lO.Fragment, {
          children: [" ", (0, lO.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              EO(LO.path, LO.line)
            },
            children: kO("codeEditorEngine:goToLine", {
              line: String(LO.line)
            })
          })]
        })]
      })
    }
    var Ry = EO(7401),
      Ky = EO(6302),
      cy = EO(41573),
      Fy = EO(41577),
      fy = EO(41593),
      Gy = EO(41598),
      Zy = EO(74),
      vy = EO(1077),
      Jy = EO(41601);
    const py = ["chat", "worldView", "docs", "ai"],
      my = {
        chat: "codeEditorChat:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      jy = ["left", "right", "top", "bottom"];

    function sy(OO) {
      return {
        ids: [OO],
        active: OO
      }
    }
    const oy = {
      left: [sy("chat")],
      right: [sy("worldView"), sy("docs"), sy("ai")],
      top: [],
      bottom: []
    };

    function iy(OO) {
      return "left" === OO || "right" === OO
    }

    function ly(OO, yO) {
      return jy.find((EO => OO[EO].some((OO => OO.ids.includes(yO)))))
    }

    function Ty(OO, yO) {
      return OO[ly(OO, yO)].find((OO => OO.ids.includes(yO)))
    }

    function uy(OO, yO) {
      return Object.fromEntries(jy.map((EO => [EO, OO[EO].map(yO).filter((OO => OO.ids.length > 0))])))
    }

    function qy(OO, yO) {
      const EO = OO.ids.indexOf(yO);
      if (-1 === EO) return OO;
      const kO = OO.ids.filter((OO => OO !== yO));
      return {
        ids: kO,
        active: OO.active === yO ? kO[Math.min(EO, kO.length - 1)] : OO.active
      }
    }

    function xy(OO, yO, EO) {
      if ("join" in EO) return EO.join === yO ? OO : uy(OO, (OO => {
        const kO = qy(OO, yO);
        return kO.ids.includes(EO.join) ? {
          ids: [...kO.ids, yO],
          active: yO
        } : kO
      }));
      const kO = uy(OO, (OO => qy(OO, yO)));
      return kO[EO.dock].push(sy(yO)), kO
    }

    function Ny(OO, yO) {
      return Ty(OO, yO).active === yO ? OO : uy(OO, (OO => OO.ids.includes(yO) ? {
        ...OO,
        active: yO
      } : OO))
    }

    function Iy(OO, yO) {
      return uy(OO, (OO => {
        const EO = OO.ids.filter((OO => yO.includes(OO)));
        return {
          ids: EO,
          active: EO.includes(OO.active) ? OO.active : EO[0]
        }
      }))
    }

    function Yy(OO, yO) {
      return jy.every((EO => OO[EO].length === yO[EO].length && OO[EO].every(((OO, kO) => {
        const LO = yO[EO][kO];
        return OO.active === LO.active && OO.ids.length === LO.ids.length && OO.ids.every(((OO, yO) => LO.ids[yO] === OO))
      }))))
    }
    const Xy = new fy.b("codeEditorPanelDocks", oy, (function(OO) {
      if ("object" !== typeof OO || null === OO) return null;
      const yO = new Set,
        EO = Object.fromEntries(jy.map((EO => {
          const kO = OO[EO],
            LO = (Array.isArray(kO) ? kO : []).flatMap((OO => {
              if ("object" !== typeof OO || null === OO) return [];
              const {
                ids: EO,
                active: kO
              } = OO, LO = (Array.isArray(EO) ? EO : []).filter((OO => !(!py.includes(OO) || yO.has(OO)) && (yO.add(OO), !0)));
              return 0 === LO.length ? [] : [{
                ids: LO,
                active: LO.includes(kO) ? kO : LO[0]
              }]
            }));
          return [EO, LO]
        })));
      for (const kO of py) yO.has(kO) || EO[ly(oy, kO)].push(sy(kO));
      return EO
    }));

    function ay(OO) {
      Xy.set(Ny(Xy.get(), OO))
    }
    const Cy = {
      chat: "comment-dots",
      worldView: "globe",
      docs: "file-lines",
      ai: "sparkle"
    };

    function Py(OO) {
      let {
        ids: yO,
        front: EO,
        closers: kO,
        activate: LO,
        onPress: zO,
        consumeClick: nO
      } = OO;
      const {
        t: dO
      } = (0, cO.B)();
      return (0, lO.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: yO.map((OO => {
          const yO = dO(my[OO]),
            BO = kO[OO],
            HO = "worldView" === OO && OO !== EO;
          return (0, lO.jsxs)("div", {
            className: KO()("PanelTab", {
              Front: OO === EO,
              Closable: !!BO,
              Paused: HO
            }),
            children: [(0, lO.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": OO === EO,
              "data-pad-tab": !0,
              "data-pad-selected": OO === EO ? "true" : "false",
              "data-pad-key": `panelTab-${OO}`,
              onPointerDown: zO && (yO => {
                zO(OO, yO)
              }),
              onClick: () => {
                nO() || LO(OO)
              },
              children: [zO && (0, lO.jsx)(mO.c, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, lO.jsx)(mO.c, {
                name: HO ? "pause" : Cy[OO]
              }), (0, lO.jsx)("span", {
                className: "PanelTabTitle",
                children: HO ? dO("codeEditorPanels:worldPaused") : yO
              })]
            }), BO && (0, lO.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": dO("codeEditorPanels:closeTab", {
                panel: yO
              }),
              onClick: BO,
              children: (0, lO.jsx)(mO.c, {
                name: "xmark"
              })
            })]
          }, OO)
        }))
      })
    }
    const ry = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      Wy = ["ai", "docs"];

    function Ay(OO) {
      return OO.some((OO => Wy.includes(OO))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function ey(OO) {
      let {
        id: yO,
        host: EO,
        front: LO
      } = OO;
      const zO = (0, kO.useRef)(null);
      return (0, kO.useLayoutEffect)((() => {
        const OO = zO.current;
        return OO.appendChild(EO), () => {
          OO.removeChild(EO)
        }
      }), [EO]), (0, lO.jsx)("div", {
        ref: zO,
        className: KO()("CodeEditorPanelSlot", {
          Behind: !LO
        }),
        "data-panel-id": yO
      })
    }

    function Sy(OO) {
      let {
        dock: yO,
        groups: EO,
        groupKey: kO,
        size: LO,
        hostFor: zO,
        closers: nO,
        worldExpanded: dO,
        movable: BO,
        onPress: HO,
        consumeClick: QO,
        activate: hO,
        hint: tO
      } = OO;
      const gO = iy(yO),
        wO = EO.some((OO => "worldView" === OO.active)),
        bO = wO && dO,
        DO = OO => EO.some((yO => yO.ids.includes(OO)));
      return (0, lO.jsx)(Jy.d, {
        side: yO,
        defaultSize: LO,
        covers: bO ? "always" : DO("worldView") || DO("ai") ? "narrow" : void 0,
        className: KO()({
          HoldsWorld: DO("worldView")
        }),
        children: (0, lO.jsx)("div", {
          className: KO()("CodeEditorDock", gO ? "Vertical" : "Horizontal", {
            WorldInFront: wO,
            WorldExpanded: bO,
            Movable: BO
          }),
          "data-dock": yO,
          children: EO.map(((OO, yO) => {
            const LO = yO === EO.length - 1,
              dO = OO.active,
              wO = OO.ids.length > 1,
              bO = "worldView" === dO && !wO && gO ? void 0 : 100 / EO.length + "%";
            return (0, lO.jsx)(Jy.d, {
              side: LO ? void 0 : gO ? "top" : "left",
              defaultSize: LO ? void 0 : bO,
              onClose: wO ? void 0 : nO[dO],
              className: KO()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === dO,
                Tabbed: wO
              }),
              children: (0, lO.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": dO,
                children: [wO && (0, lO.jsx)(Py, {
                  ids: OO.ids,
                  front: dO,
                  closers: nO,
                  activate: hO,
                  onPress: BO ? HO : void 0,
                  consumeClick: QO
                }), (0, lO.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  children: OO.ids.map((OO => (0, lO.jsx)(ey, {
                    id: OO,
                    host: zO(OO),
                    front: OO === dO
                  }, OO)))
                }), (null === tO || void 0 === tO ? void 0 : tO.front) === dO && (0, lO.jsx)(VO.b, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: tO.content
                })]
              })
            }, kO(OO))
          }))
        })
      })
    }
    const My = 40,
      OE = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function yE(OO) {
      return [OO.left + OO.width / 2, OO.top + OO.height / 2]
    }

    function EE(OO) {
      const [yO, EO] = yE(OO);
      return {
        left: yO - 70,
        top: EO - 70,
        width: 140,
        height: 140
      }
    }

    function kE(OO, yO) {
      const {
        left: EO,
        top: kO,
        width: LO,
        height: zO
      } = OO;
      return yO ? {
        left: EO,
        top: kO + zO / 2,
        width: LO,
        height: zO / 2
      } : {
        left: EO + LO / 2,
        top: kO,
        width: LO / 2,
        height: zO
      }
    }

    function LE(OO, yO) {
      let {
        main: EO,
        centre: kO
      } = yO;
      if (iy(OO)) {
        const yO = .3 * kO.width;
        return {
          left: "left" === OO ? kO.left : kO.left + kO.width - yO,
          top: EO.top,
          width: yO,
          height: EO.height
        }
      }
      const LO = .3 * kO.height;
      return {
        left: kO.left,
        top: "top" === OO ? kO.top : kO.top + kO.height - LO,
        width: kO.width,
        height: LO
      }
    }

    function zE(OO, yO, EO, kO) {
      return iy(OO) ? EO.codeWidth + kO - yO.width < 280 : EO.code.height + kO - yO.height < 160
    }

    function nE(OO, yO, EO) {
      const [kO, LO] = yE(yO), zO = OO.filter((OO => "worldView" !== OO));
      let nO = null,
        dO = 1 / 0;
      for (const BO of zO.length > 0 ? zO : OO) {
        const OO = EO.groups[BO];
        if (OO) {
          const [yO, EO] = yE(OO), zO = Math.hypot(yO - kO, EO - LO);
          zO < dO && (nO = BO, dO = zO)
        }
      }
      return nO
    }

    function dE(OO, yO, EO, kO) {
      const LO = Iy(OO, yO),
        zO = jy.flatMap((OO => LO[OO].filter((OO => !OO.ids.includes(EO))).map((OO => OO.active)))),
        nO = OO => LO[OO].filter((OO => OO.ids.some((OO => OO !== EO)))).length + 1,
        dO = ly(OO, EO),
        BO = 1 === LO[dO].length && 1 === LO[dO][0].ids.length && !!kO.docks[dO],
        HO = OO => BO && iy(OO) === iy(dO) ? iy(OO) ? kO.docks[dO].width : kO.docks[dO].height : 0,
        QO = LO[dO].some((OO => 1 === OO.ids.length && OO.ids[0] === EO)),
        hO = OO => {
          const yO = kO.docks[OO];
          if (!yO || OO === dO && QO) return !1;
          const zO = ((OO, yO) => {
            const zO = LO[OO].findIndex((OO => OO.ids.includes("worldView"))),
              nO = LO[OO][zO],
              dO = null === nO || void 0 === nO ? void 0 : nO.ids.filter((OO => OO !== EO));
            return iy(OO) && "worldView" !== EO && "worldView" === (null === dO || void 0 === dO ? void 0 : dO.join()) ? 1 === nO.ids.length && zO < LO[OO].length - 1 ? kO.groups.worldView.height : Math.min(9 * yO.width / 16, yO.height / 2) : 0
          })(OO, yO);
          return ((iy(OO) ? yO.height : yO.width) - zO) / (nO(OO) - (zO > 0 ? 1 : 0)) < 160
        },
        VO = [],
        tO = (zO, nO) => {
          var dO;
          nO ? VO.push({
            ...zO,
            place: {
              join: nO
            },
            preview: kO.groups[nO],
            keepsCodeRoom: !0
          }) : (dO = zO.place, Yy(Iy(xy(OO, EO, dO), yO), LO) || VO.push({
            ...zO,
            keepsCodeRoom: !1
          }))
        },
        [gO, wO] = yE(kO.main),
        [bO, DO] = yE(kO.code),
        UO = {
          left: [kO.main.left + 10 + 20, wO],
          right: [kO.main.left + kO.main.width - 10 - 20, wO],
          top: [gO, kO.main.top + 10 + 20],
          bottom: [gO, kO.main.top + kO.main.height - 10 - 20]
        };
      for (const RO of jy) {
        const OO = {
            dock: RO
          },
          yO = kO.docks[RO],
          EO = nO(RO) > 1 && yO ? kE(yO, iy(RO)) : LE(RO, kO),
          dO = (0 === LO[RO].length ? zE(RO, EO, kO, HO(RO)) : hO(RO)) ? nE(zO, EO, kO) : null,
          [BO, QO] = OE[RO];
        tO({
          key: `edge-${RO}`,
          kind: "edge",
          arrow: RO,
          x: UO[RO][0],
          y: UO[RO][1],
          place: OO,
          preview: EO
        }, dO), tO({
          key: `compass-${RO}`,
          kind: "compass",
          arrow: RO,
          x: bO + 44 * BO,
          y: DO + 44 * QO,
          place: OO,
          preview: EO
        }, dO)
      }
      for (const RO of zO) {
        const OO = kO.groups[RO];
        if (OO) {
          const [yO, EO] = yE(OO);
          VO.push({
            key: `tab-${RO}`,
            kind: "tab",
            arrow: null,
            x: yO,
            y: EO,
            place: {
              join: RO
            },
            preview: OO,
            keepsCodeRoom: !1
          })
        }
      }
      return VO
    }

    function BE(OO, yO, EO) {
      var kO, LO;
      return null !== (kO = null !== (LO = OO.find((OO => Math.abs(yO - OO.x) <= 20 && Math.abs(EO - OO.y) <= 20))) && void 0 !== LO ? LO : OO.find((OO => "tab" === OO.kind && (OO => {
        let {
          left: kO,
          top: LO,
          width: zO,
          height: nO
        } = OO;
        return yO >= kO && yO <= kO + zO && EO >= LO && EO <= LO + nO
      })(OO.preview)))) && void 0 !== kO ? kO : null
    }
    const HE = {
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

    function QE(OO) {
      let {
        drag: yO
      } = OO;
      const {
        t: EO
      } = (0, cO.B)(), {
        main: kO,
        guides: LO,
        target: zO
      } = yO, nO = OO => ({
        left: OO.left - kO.left,
        top: OO.top - kO.top,
        width: OO.width,
        height: OO.height
      }), dO = LO.some((OO => "compass" === OO.kind)), BO = yO.x - kO.left > kO.width - 200;
      return (0, lO.jsxs)("div", {
        className: "PanelDockGuides",
        children: [zO && (0, lO.jsx)("div", {
          className: "PanelDockPreview",
          style: nO(zO.preview)
        }), dO && (0, lO.jsx)(VO.b, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: nO(EE(yO.code))
        }), LO.map((OO => {
          const yO = OO.arrow && HE[OO.arrow];
          return (0, lO.jsxs)("div", {
            className: KO()("PanelDockGuide", `PanelDockGuide-${OO.kind}`, {
              Targeted: OO === zO
            }),
            style: nO({
              left: OO.x - 20,
              top: OO.y - 20,
              width: My,
              height: My
            }),
            children: [yO && (0, lO.jsx)(mO.c, {
              name: yO.name,
              flip: yO.flip
            }), !yO && (0, lO.jsx)(mO.c, {
              name: "layer-group"
            })]
          }, OO.key)
        })), (0, lO.jsxs)(VO.b, {
          level: 2,
          className: KO()("PanelDockDragLabel", {
            Left: BO
          }),
          style: {
            left: yO.x - kO.left,
            top: yO.y - kO.top
          },
          children: [EO(my[yO.id]), zO && "join" in zO.place && (0, lO.jsx)("div", {
            className: "PanelDockDragNote",
            children: EO(zO.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: EO(my[zO.place.join])
            })
          })]
        })]
      })
    }
    var hE = EO(50),
      VE = EO(1962),
      tE = EO(2158);

    function gE(OO, yO) {
      (0, kO.useEffect)((() => {
        if (!OO) return;
        const EO = OO => {
          if ("Escape" === OO.key) {
            if (!(0, VE.v)(yO)) return;
            OO.stopPropagation(), OO.preventDefault(), yO()
          } else EO = OO.code, Object.entries(DO.w).some((OO => {
            let [yO, kO] = OO;
            const LO = hE.g[yO];
            return LO.includes("ui") && !LO.includes("core") && kO.includes(EO)
          })) && !(0, tE.isTextEntry)(OO.target) && OO.preventDefault();
          var EO
        };
        window.addEventListener("keydown", EO, !0);
        const kO = (0, VE.n)(yO);
        return () => {
          window.removeEventListener("keydown", EO, !0), kO()
        }
      }), [OO, yO])
    }

    function wE(OO) {
      const {
        left: yO,
        top: EO,
        width: kO,
        height: LO
      } = OO.getBoundingClientRect();
      return {
        left: yO,
        top: EO,
        width: kO,
        height: LO
      }
    }

    function bE(OO) {
      var yO, EO;
      const kO = wE(OO.querySelector(".CodeEditorCentreRow")),
        LO = {
          main: wE(OO),
          centre: wE(OO.querySelector(".CodeEditorCentre")),
          code: kO,
          codeWidth: kO.width - (null !== (yO = null === (EO = OO.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === EO ? void 0 : EO.getBoundingClientRect().width) && void 0 !== yO ? yO : 0),
          docks: {},
          groups: {}
        };
      for (const zO of OO.querySelectorAll("[data-dock]")) LO.docks[zO.dataset.dock] = wE(zO);
      for (const zO of OO.querySelectorAll("[data-group-front]")) LO.groups[zO.dataset.groupFront] = wE(zO);
      return LO
    }

    function DE(OO, yO, EO) {
      const [LO, zO] = (0, kO.useState)(null), nO = (0, kO.useRef)({
        layout: OO,
        shown: yO,
        onDrop: EO
      });
      nO.current = {
        layout: OO,
        shown: yO,
        onDrop: EO
      };
      const dO = (0, kO.useRef)(null),
        BO = (0, kO.useRef)(!1);
      gE(null !== LO, (0, kO.useCallback)((() => {
        var OO;
        null === (OO = dO.current) || void 0 === OO || OO.call(dO)
      }), []));
      const HO = (0, kO.useCallback)(((OO, yO) => {
        if (0 !== yO.button || dO.current) return;
        yO.preventDefault();
        const EO = yO.currentTarget,
          kO = EO.closest(".CodeEditorMainArea"),
          {
            pointerId: LO,
            clientX: HO,
            clientY: QO
          } = yO;
        let hO = null;
        BO.current = !1;
        const VO = yO => {
            if (yO.pointerId === LO) {
              if (!hO) {
                if (Math.hypot(yO.clientX - HO, yO.clientY - QO) < 6) return;
                const {
                  layout: EO,
                  shown: LO
                } = nO.current, zO = bE(kO);
                hO = {
                  id: OO,
                  x: 0,
                  y: 0,
                  main: zO.main,
                  code: zO.code,
                  guides: dE(EO, LO, OO, zO),
                  target: null
                }, BO.current = !0
              }
              yO.preventDefault(), hO = {
                ...hO,
                x: yO.clientX,
                y: yO.clientY,
                target: BE(hO.guides, yO.clientX, yO.clientY)
              }, zO(hO)
            }
          },
          tO = yO => {
            if (yO.pointerId !== LO) return;
            const EO = hO && BE(hO.guides, yO.clientX, yO.clientY);
            bO(), wO(), EO && nO.current.onDrop(OO, EO.place, EO.keepsCodeRoom)
          },
          gO = OO => {
            OO.pointerId === LO && DO()
          },
          wO = () => {
            setTimeout((() => {
              BO.current = !1
            }))
          },
          bO = () => {
            dO.current = null, window.removeEventListener("pointermove", VO), window.removeEventListener("pointerup", tO), window.removeEventListener("lostpointercapture", gO), EO.isConnected && EO.hasPointerCapture(LO) && EO.releasePointerCapture(LO), zO(null)
          },
          DO = () => {
            bO(), BO.current && window.addEventListener("pointerup", wO, {
              once: !0
            })
          };
        dO.current = DO, EO.setPointerCapture(LO), window.addEventListener("pointermove", VO), window.addEventListener("pointerup", tO), window.addEventListener("lostpointercapture", gO)
      }), []);
      return {
        drag: LO,
        press: HO,
        consumeClick: (0, kO.useCallback)((() => BO.current), [])
      }
    }

    function UE() {
      const OO = (0, vy.p)(Jy.e),
        [yO, EO] = (0, fy.i)(Xy),
        kO = OO ? oy : yO,
        LO = Yy(kO, oy) ? null : () => {
          EO(oy)
        };
      return {
        narrow: OO,
        layout: kO,
        setLayout: EO,
        reset: LO
      }
    }

    function RE(OO) {
      const {
        layout: yO
      } = UE();
      return function(OO, yO) {
        const EO = Iy(OO, yO);
        return jy.flatMap((OO => EO[OO].map((OO => OO.active))))
      }(yO, OO)
    }

    function KE(OO) {
      let {
        panels: yO,
        worldExpanded: EO,
        children: LO
      } = OO;
      const {
        t: zO
      } = (0, cO.B)(), {
        narrow: nO,
        layout: dO,
        setLayout: BO
      } = UE(), HO = !nO && !EO, QO = py.filter((OO => !1 !== yO[OO])), hO = OO => yO[OO], [VO] = (0, kO.useState)((() => new Map)), tO = (0, kO.useRef)(dO), gO = (0, kO.useRef)(null);
      Yy(tO.current, dO) || (gO.current ??= function(OO) {
        const yO = [],
          EO = document.activeElement;
        let kO = null;
        for (const LO of OO) {
          for (const OO of LO.querySelectorAll("*")) 0 === OO.scrollTop && 0 === OO.scrollLeft || yO.push([OO, OO.scrollTop, OO.scrollLeft]);
          EO instanceof HTMLElement && LO.contains(EO) && (kO = () => EO)
        }
        return () => {
          var OO, EO;
          for (const [kO, LO, zO] of yO) kO.scrollTop = LO, kO.scrollLeft = zO;
          null === (OO = kO) || void 0 === OO || null === (EO = OO()) || void 0 === EO || EO.focus({
            preventScroll: !0
          })
        }
      }(VO.values())), (0, kO.useLayoutEffect)((() => {
        var OO;
        tO.current = dO, null === (OO = gO.current) || void 0 === OO || OO.call(gO), gO.current = null
      }), [dO]);
      const [wO, bO] = (0, kO.useState)(null);
      (0, kO.useEffect)((() => {
        if (!wO) return;
        const OO = setTimeout((() => {
          bO(null)
        }), 5e3);
        return () => {
          clearTimeout(OO)
        }
      }), [wO]);
      const DO = (0, kO.useCallback)(((OO, yO) => {
          bO({
            front: OO,
            content: zO("codeEditorPanels:joinedForCode", {
              panel: zO(my[OO]),
              group: zO(my[yO])
            })
          })
        }), [zO]),
        UO = (0, kO.useCallback)(((OO, yO, EO) => {
          BO(xy(Xy.get(), OO, yO)), EO && "join" in yO && DO(OO, yO.join)
        }), [BO, DO]),
        {
          drag: RO,
          press: FO,
          consumeClick: fO
        } = DE(dO, QO, UO),
        GO = (0, kO.useRef)(null);
      GO.current = (OO, yO) => {
        const EO = yO.target;
        HO && EO.closest("[data-panel-drag]") && !EO.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && FO(OO, yO)
      };
      const ZO = OO => {
          let yO = VO.get(OO);
          return yO || (yO = document.createElement("div"), yO.className = "CodeEditorPanelHost", yO.addEventListener("pointerdown", (yO => {
            GO.current(OO, yO)
          })), VO.set(OO, yO)), yO
        },
        vO = (OO, yO) => {
          const EO = function(OO, yO, EO, kO) {
            const LO = ly(OO, EO),
              zO = Iy(OO, yO)[LO],
              nO = kO.groups[EO];
            if (!zO.some((OO => 1 === OO.ids.length && OO.ids[0] === EO)) || !nO) return null;
            const dO = iy(LO);
            return (zO.length > 1 ? (dO ? nO.height : nO.width) < 160 : dO ? kO.codeWidth < 280 : kO.code.height < 160) ? nE(Object.keys(kO.groups).filter((OO => OO !== EO)), nO, kO) : null
          }(yO, QO, OO, bE(ZO(OO).closest(".CodeEditorMainArea")));
          return EO ? (DO(OO, EO), xy(yO, OO, {
            join: EO
          })) : yO
        },
        JO = (0, kO.useRef)(null),
        pO = QO.join();
      (0, kO.useLayoutEffect)((() => {
        const OO = JO.current;
        JO.current = QO;
        const yO = QO.filter((yO => OO && !OO.includes(yO)));
        if (nO || 0 === yO.length) return;
        const EO = Xy.get(),
          kO = yO.reduce(Ny, EO),
          LO = 1 === yO.length ? vO(yO[0], kO) : kO;
        Yy(LO, EO) || BO(LO)
      }), [pO, nO]);
      const mO = Object.fromEntries(QO.map((OO => [OO, hO(OO).close]))),
        jO = Iy(dO, QO),
        sO = OO => Ty(dO, OO.ids[0]).ids[0],
        oO = function(OO) {
          const yO = yO => OO[yO].flatMap((OO => OO.ids)),
            EO = OO => {
              const EO = yO(OO);
              return EO.length > 0 ? ry.find((OO => {
                let [yO] = OO;
                return EO.includes(yO)
              }))[1] : "0px"
            },
            kO = yO("left").some((OO => "chat" !== OO));
          return {
            left: EO("left"),
            right: kO ? `min(${EO("right")}, calc(70% - ${EO("left")}))` : EO("right"),
            top: Ay(yO("top")),
            bottom: Ay(yO("bottom"))
          }
        }(jO),
        iO = OO => jO[OO].length > 0 && (0, lO.jsx)(Sy, {
          dock: OO,
          groups: jO[OO],
          groupKey: sO,
          size: oO[OO],
          hostFor: ZO,
          closers: mO,
          worldExpanded: EO,
          movable: HO,
          onPress: FO,
          consumeClick: fO,
          activate: ay,
          hint: wO
        });
      return (0, lO.jsxs)(lO.Fragment, {
        children: [iO("left"), (0, lO.jsxs)("div", {
          className: KO()("CodeEditorCentre", {
            HoldsWorld: [...jO.top, ...jO.bottom].some((OO => OO.ids.includes("worldView")))
          }),
          children: [iO("top"), (0, lO.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: LO
          }), iO("bottom")]
        }), iO("right"), RO && (0, lO.jsx)(QE, {
          drag: RO
        }), QO.map((OO => (0, Zy.createPortal)(hO(OO).content, ZO(OO), OO)))]
      })
    }

    function cE(OO) {
      let {
        label: yO,
        hint: EO
      } = OO;
      return (0, lO.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, lO.jsx)("span", {
          children: yO
        }), (0, lO.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: EO
        })]
      })
    }

    function FE(OO) {
      let {
        label: yO,
        hint: EO,
        checked: kO,
        onChange: LO
      } = OO;
      return (0, lO.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, lO.jsx)(cE, {
          label: yO,
          hint: EO
        }), (0, lO.jsx)(Ky.d, {
          checked: kO,
          onChange: OO => {
            LO(OO.target.checked)
          }
        })]
      })
    }

    function fE() {
      const {
        t: OO
      } = (0, cO.B)(), {
        reset: yO
      } = UE();
      return yO ? (0, lO.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, lO.jsx)(cE, {
          label: OO("codeEditorPanels:panelLayout"),
          hint: OO("codeEditorPanels:panelLayoutHint")
        }), (0, lO.jsx)(wO.g, {
          className: "CodeEditorButton",
          onClick: yO,
          children: OO("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function GE(OO) {
      let {
        engine: yO,
        onSetEngine: EO,
        aiHints: kO,
        variation: LO
      } = OO;
      const {
        t: zO
      } = (0, cO.B)(), [nO] = (0, fy.i)(fy.g), {
        answer: dO,
        hasPlayer: BO
      } = (0, Fy.d)(cy.i);
      return (0, lO.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, lO.jsx)(Oy.c, {
          children: zO("codeEditor:moreOptions")
        }), yO && (0, lO.jsx)(FE, {
          label: zO("codeEditorEngine:toggle"),
          hint: zO("codeEditorEngine:toggleHint"),
          checked: "ses" === yO,
          onChange: OO => {
            EO(OO ? "ses" : "quickjs")
          }
        }), kO && (0, lO.jsx)(FE, {
          label: zO("codeEditorAiHints:toggle"),
          hint: zO("codeEditorAiHints:toggleHint"),
          checked: kO.shown,
          onChange: kO.setShown
        }), kO && BO && (0, lO.jsx)(FE, {
          label: zO("aiHelperSafetyCheck:toggle"),
          hint: zO("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === dO,
          onChange: Gy.g
        }), kO && fy.g.canChange && (0, lO.jsx)(FE, {
          label: zO("codeEditorAiKeySafetyCheck:toggle"),
          hint: zO("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: nO,
          onChange: Gy.d
        }), (0, lO.jsx)(fE, {}), LO && (0, lO.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, lO.jsx)(Ry.e, {
            label: "codeEditor:variationLabel",
            children: (0, lO.jsx)(hy.d, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: LO.name,
              onValueChange: LO.setName,
              onEnter: LO.reload
            })
          }), (0, lO.jsx)(wO.A, {
            className: "CodeEditorButton",
            onClick: LO.reload,
            children: zO("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var ZE = EO(1643),
      vE = EO(37671),
      JE = EO(37674);

    function pE(OO) {
      let {
        close: yO
      } = OO;
      const {
        t: EO
      } = (0, cO.B)(), kO = [{
        name: EO("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: EO("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: EO("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, lO.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, lO.jsx)(Oy.c, {
          children: EO("codeEditor:tutorialsTitle")
        }), (0, lO.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: kO.map((OO => (0, lO.jsx)(wO.d, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              yO(), (0, JE.P)(OO.tutorial)
            },
            children: OO.name
          }, OO.tutorial)))
        })]
      })
    }
    var mE = EO(32);

    function jE() {
      const {
        t: OO
      } = (0, cO.B)();
      return (0, lO.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, lO.jsx)("p", {
          children: OO("winterGameJam:enter")
        }), (0, lO.jsx)("p", {
          children: OO("winterGameJam:prize")
        })]
      })
    }
    const sE = "winterGameJamPopupShown",
      oE = ["welcome", "docsOverview", "aiHelperOverview"];

    function iE(OO) {
      let {
        onExport: yO
      } = OO;
      const {
        t: EO
      } = (0, cO.B)(), LO = (0, kO.useRef)(null), zO = (0, kO.useRef)(yO);
      zO.current = yO;
      const nO = () => {
        mE.i.setItem(sE, !0), LO.current = function(OO) {
          let {
            onPublish: yO
          } = OO;
          return sO.NotificationProvider.showCustomPopup({
            body: OO => (0, lO.jsx)(jO.g, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, lO.jsx)(jE, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  OO(), yO()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: XO.b
          })
        }({
          onPublish: () => {
            zO.current("Holiday")
          }
        })
      };
      return (0, kO.useEffect)((() => {
        const OO = () => {
          !0 === mE.i.getItem(sE) || oE.some((OO => null !== (0, JE.t)(OO))) || sO.NotificationProvider.hasPopup() || nO()
        };
        let yO = setTimeout(OO, 0);
        const EO = () => {
            clearTimeout(yO), yO = setTimeout(OO, 0)
          },
          kO = (0, JE.S)(EO),
          zO = sO.NotificationProvider.subscribePopupChanges(EO);
        return () => {
          var OO;
          clearTimeout(yO), kO(), zO(), null === (OO = LO.current) || void 0 === OO || OO.tearDownNotification()
        }
      }), []), (0, lO.jsxs)(wO.d, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: EO("winterGameJam:button"),
        onClick: nO,
        children: [(0, lO.jsx)(mO.c, {
          name: "snowflake"
        }), (0, lO.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: EO("winterGameJam:button")
        })]
      })
    }
    var lE = EO(718),
      TE = EO(2391),
      uE = EO(41186),
      qE = EO(5228);
    const xE = (0, kO.forwardRef)((function(OO, yO) {
      let {
        value: EO,
        onChange: kO,
        onSubmit: LO,
        placeholder: zO,
        maxLength: nO,
        rows: dO = 2,
        allowNewLines: BO = !1,
        onKeyDown: HO,
        before: QO
      } = OO;
      const {
        t: hO
      } = (0, cO.B)(), VO = "" !== EO.trim(), tO = () => {
        VO && LO()
      };
      return (0, lO.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [QO, (0, lO.jsx)("textarea", {
          ref: yO,
          className: "PanelPromptInput",
          value: EO,
          maxLength: nO,
          rows: dO,
          placeholder: zO,
          spellCheck: !1,
          autoComplete: "off",
          onChange: OO => {
            kO(BO ? OO.target.value : OO.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: OO => {
            OO.nativeEvent.isComposing || 229 === OO.nativeEvent.keyCode ? OO.stopPropagation() : "Escape" !== OO.key && (OO.stopPropagation(), null === HO || void 0 === HO || HO(OO), OO.defaultPrevented || "Enter" !== OO.key || BO && OO.shiftKey || (OO.preventDefault(), tO()))
          }
        }), (0, lO.jsx)(wO.d, {
          className: "PanelPromptSend",
          disabled: !VO,
          onClick: tO,
          ariaLabel: hO("codeEditorPanels:send"),
          children: (0, lO.jsx)(mO.c, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function NE(OO) {
      let {
        inputRef: yO
      } = OO;
      const {
        t: EO
      } = (0, cO.B)(), {
        messages: LO,
        reportedPlayers: zO,
        channel: nO
      } = (0, qE.h)(), [dO, BO] = (0, kO.useState)(""), HO = (0, kO.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, lO.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, lO.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, lO.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: EO("codeEditorChat:title")
          })
        }), 0 === LO.length ? (0, lO.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: EO("codeEditorChat:empty")
        }) : (0, lO.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, lO.jsx)(uE.d, {
            messages: LO,
            reportedPlayers: zO
          })
        }), (0, lO.jsx)(xE, {
          ref: yO,
          value: dO,
          onChange: BO,
          onSubmit: () => {
            (0, qE.g)(dO), BO(""), HO.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: pO.Dc,
          rows: 1,
          placeholder: nO ? EO("touchOnly" === (0, lE.d)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: nO.channelName
          }) : EO("codeEditorChat:placeholder"),
          before: nO && (0, lO.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: nO.elementBgColor
            },
            onClick: () => {
              qE.c.selectNextChannel(), yO.current.focus()
            },
            children: (0, lO.jsx)(TE.b, {
              text: nO.elementContent
            })
          }),
          onKeyDown: OO => {
            const yO = dO === HO.current.text;
            if ("ArrowUp" !== OO.key && "ArrowDown" !== OO.key || !yO && "" !== dO) "Tab" === OO.key && !OO.shiftKey && nO && (OO.preventDefault(), qE.c.selectNextChannel());
            else {
              OO.preventDefault();
              const EO = yO ? HO.current.stepsBack : 0;
              HO.current = (0, qE.e)(EO + ("ArrowUp" === OO.key ? 1 : -1)), BO(HO.current.text)
            }
          }
        })]
      })
    }
    var IE = EO(21),
      YE = EO(2400),
      XE = EO(1478);
    class aE {
      constructor(OO, yO, EO) {
        this.measure = OO, this.apply = yO, this.now = EO, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var OO, yO;
        return null !== (OO = null === (yO = this.last) || void 0 === yO ? void 0 : yO.rect) && void 0 !== OO ? OO : null
      }
      sync() {
        const OO = function(OO) {
          const yO = Math.round(OO.left),
            EO = Math.round(OO.top);
          return {
            left: yO,
            top: EO,
            width: Math.round(OO.right) - yO,
            height: Math.round(OO.bottom) - EO
          }
        }(this.measure());
        if (OO.width <= 0 || OO.height <= 0) return;
        const yO = this.now(),
          EO = this.last;
        let kO = {
          width: OO.width,
          height: OO.height
        };
        null === EO || OO.width === EO.rect.width && OO.height === EO.rect.height || (this.resizing = yO - this.resizedAt < 100, this.resizedAt = yO);
        const LO = null !== EO && this.resizing && yO - this.resizedAt < 100 && (OO.width !== EO.bufferSize.width || OO.height !== EO.bufferSize.height);
        LO && (this.stretchedAt ??= yO), LO && yO - this.stretchedAt < 250 ? kO = EO.bufferSize : this.stretchedAt = null;
        const zO = {
          rect: OO,
          bufferSize: kO
        };
        var nO, dO;
        null !== EO && (dO = zO, (nO = EO).rect.left === dO.rect.left && nO.rect.top === dO.rect.top && nO.rect.width === dO.rect.width && nO.rect.height === dO.rect.height && nO.bufferSize.width === dO.bufferSize.width && nO.bufferSize.height === dO.bufferSize.height) || (this.last = zO, this.apply(zO))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function CE(OO) {
      const {
        style: yO
      } = document.documentElement;
      for (const [EO, kO] of [
          ["--worldViewLeft", null === OO || void 0 === OO ? void 0 : OO.left],
          ["--worldViewTop", null === OO || void 0 === OO ? void 0 : OO.top],
          ["--worldViewWidth", null === OO || void 0 === OO ? void 0 : OO.width],
          ["--worldViewHeight", null === OO || void 0 === OO ? void 0 : OO.height]
        ]) void 0 === kO ? yO.removeProperty(EO) : yO.setProperty(EO, `${kO}px`)
    }
    var PE = EO(1468);

    function rE(OO) {
      return (0, PE.u)().some((yO => yO !== OO))
    }

    function WE(OO, yO) {
      return OO.map((OO => yO ? String(OO) : OO.toFixed(1))).join(", ")
    }

    function AE(OO) {
      let {
        freeCamera: yO,
        picking: EO,
        hovered: LO
      } = OO;
      const {
        t: zO
      } = (0, cO.B)(), nO = (0, kO.useRef)(null), BO = (0, kO.useRef)(null);
      return (0, kO.useEffect)((() => {
        const OO = (OO, yO) => {
            OO.textContent !== yO && (OO.textContent = yO)
          },
          EO = () => {
            const EO = yO ? dO.gameBridge.lookup("freeCameraPos", null) : null;
            OO(nO.current, WE(null !== EO && void 0 !== EO ? EO : dO.gameBridge.lookup("localPos", null), !1));
            const kO = dO.gameBridge.lookup("targetedBlockPos", null);
            OO(BO.current, kO ? WE(kO, !0) : "-")
          };
        return EO(), (0, XE.P)(EO)
      }), [yO]), (0, lO.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, lO.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: zO(yO ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, lO.jsx)("span", {
          ref: nO
        }), (0, lO.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: zO("codeEditorWorld:lookingAt")
        }), (0, lO.jsx)("span", {
          ref: BO,
          hidden: EO
        }), EO && (0, lO.jsxs)(lO.Fragment, {
          children: [(0, lO.jsx)("span", {
            children: LO ? WE(LO.pos, !0) : "-"
          }), LO && (0, lO.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: LO.name
          })]
        })]
      })
    }
    var eE = EO(41604),
      SE = EO(1784);

    function ME(OO) {
      const yO = OO.currentTarget.getBoundingClientRect();
      return {
        x: (OO.clientX - yO.left) / yO.width,
        y: (OO.clientY - yO.top) / yO.height
      }
    }

    function Ok(OO) {
      const [yO, EO] = (0, kO.useState)(!1), [LO, zO] = (0, kO.useState)(null), nO = (0, kO.useRef)(null);
      (0, kO.useEffect)((() => {
        if (!yO) return;
        let OO = null,
          EO = null,
          kO = 1 / 0;
        const LO = (0, XE.M)((yO => {
          kO += yO;
          const LO = nO.current;
          if (LO === EO && kO < 100) return;
          EO = LO, kO = 0;
          const BO = LO && dO.gameBridge.lookup("blockAtViewPoint", LO);
          var HO, QO;
          (HO = BO) === (QO = OO) || null !== HO && null !== QO && HO.name === QO.name && (0, eE.h)(HO.pos, QO.pos) && (0, eE.h)(HO.normal, QO.normal) || (OO = BO, zO(BO), dO.gameBridge.send("setBlockHighlight", BO))
        }));
        return () => {
          LO(), null !== OO && dO.gameBridge.send("setBlockHighlight", null), zO(null)
        }
      }), [yO]);
      const BO = (0, kO.useCallback)((() => {
        EO(!1)
      }), []);
      gE(yO, BO);
      const HO = kO => {
          if (!yO) return;
          const LO = dO.gameBridge.lookup("blockAtViewPoint", ME(kO));
          null !== LO && (EO(!1), OO(LO.pos))
        },
        QO = yO ? (0, SE.h)(HO, "pointerup") : null,
        hO = {
          onPointerDown: OO => {
            null === QO || void 0 === QO || QO.onPointerDown(OO)
          },
          onPointerMove: OO => {
            nO.current = ME(OO)
          },
          onPointerLeave: () => {
            nO.current = null
          },
          onPointerUp: null === QO || void 0 === QO ? void 0 : QO.onPointerUp,
          onClick: OO => {
            "pointerType" in OO.nativeEvent && "touch" === OO.nativeEvent.pointerType || HO(OO)
          }
        };
      return {
        picking: yO,
        setPicking: EO,
        hovered: LO,
        slotHandlers: hO
      }
    }

    function yk(OO) {
      dO.gameBridge.send("setFreeCameraMovesFly", OO)
    }

    function Ek(OO) {
      let {
        shown: yO,
        inView: EO,
        setShown: nO,
        canInsertCode: dO,
        unlock: BO
      } = OO;
      const {
        t: QO
      } = (0, cO.B)(), {
        isTouchScreen: hO
      } = (0, IE.r)(["isTouchScreen"]), VO = (0, kO.useRef)(null), tO = (0, kO.useCallback)((() => {
        var OO;
        null === (OO = VO.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === OO || OO.focus()
      }), []), {
        control: bO,
        take: DO,
        release: UO,
        blocked: RO
      } = function(OO, yO) {
        const [EO, LO] = (0, kO.useState)("none"), nO = (0, kO.useRef)("none"), [dO, BO] = (0, kO.useState)(!1), HO = OO => {
          nO.current = OO, LO(OO)
        }, QO = (0, kO.useCallback)((() => {
          const EO = nO.current;
          "none" !== EO && (HO("none"), (0, PE.C)(yO.request), "mouse" === EO && OO())
        }), [OO, yO]), hO = (0, kO.useCallback)((OO => {
          rE(yO.request) ? BO(!0) : (HO("mouse" === OO && "touchOnly" !== (0, lE.d)() ? "mouse" : "touch"), (0, PE.y)(yO.request))
        }), [yO]);
        return (0, zO.g)("pointerLockUpdate", (OO => {
          OO && "touch" === nO.current && "touchOnly" !== (0, lE.d)() ? HO("mouse") : OO || "mouse" !== nO.current || QO()
        })), (0, kO.useEffect)((() => {
          if (!dO) return;
          const OO = () => {
            rE(yO.request) || BO(!1)
          };
          return OO(), (0, PE.o)(OO)
        }), [dO, yO]), gE("none" !== EO, QO), (0, kO.useEffect)((() => {
          if ("none" === EO) return;
          const OO = OO => {
            (0, tE.isTextEntry)(OO.target) && QO()
          };
          return document.addEventListener("focusin", OO), () => {
            document.removeEventListener("focusin", OO)
          }
        }), [EO, QO]), (0, kO.useEffect)((() => (document.addEventListener("pointerlockerror", QO), () => {
          document.removeEventListener("pointerlockerror", QO)
        })), [QO]), (0, kO.useEffect)((() => () => {
          "none" !== nO.current && yO.wanted() && (0, PE.C)(yO.request)
        }), [yO]), {
          control: EO,
          take: hO,
          release: QO,
          blocked: dO
        }
      }(tO, BO), FO = (0, vy.p)(Jy.e);
      (0, kO.useEffect)((() => {
        "touch" !== bO || "shown" !== yO || FO ? "none" === bO && "expanded" === yO && nO("shown") : nO("expanded")
      }), [bO, FO]),
      function(OO, yO, EO) {
        const LO = (0, kO.useRef)(yO);
        LO.current = yO;
        const zO = (0, kO.useRef)(null);
        (0, kO.useLayoutEffect)((() => {
          if (!EO) return;
          const yO = new aE((() => OO.current.getBoundingClientRect()), (OO => {
            var yO;
            "none" !== LO.current && CE(null !== (yO = null === OO || void 0 === OO ? void 0 : OO.rect) && void 0 !== yO ? yO : null), (0, XE.T)().setGameView(OO)
          }), (() => performance.now()));
          zO.current = yO, yO.sync();
          const kO = (0, XE.L)((() => {
            yO.sync()
          }));
          return () => {
            kO(), IE.e.set({
              worldPanelHud: null
            }), yO.stop(), zO.current = null
          }
        }), [OO, EO]), (0, kO.useLayoutEffect)((() => {
          const OO = zO.current;
          OO && (OO.sync(), CE("none" === yO ? null : OO.rect), IE.e.set({
            worldPanelHud: yO
          }))
        }), [yO, EO])
      }(VO, "touch" === bO ? "touchControls" : "none", EO), (0, kO.useEffect)((() => {
        EO || UO()
      }), [EO, UO]);
      const {
        picking: fO,
        setPicking: GO,
        hovered: ZO,
        slotHandlers: {
          onPointerDown: vO,
          ...JO
        }
      } = Ok((OO => {
        LO.l.Bh("CodeEditorInsertText", {
          text: `[${OO.join(", ")}]`,
          focus: !hO
        }), (0, Jy.e)() && nO("hidden")
      })), pO = function() {
        const {
          allowed: OO,
          movesFly: yO
        } = (0, HO.k)("freeCamera"), EO = (0, kO.useRef)(yO), LO = (0, kO.useRef)(yO);
        return LO.current !== yO && (LO.current = yO, EO.current = yO), (0, kO.useEffect)((() => () => {
          EO.current && yk(!1)
        }), []), {
          allowed: OO,
          on: yO,
          toggle: () => {
            EO.current = !yO, yk(!yO)
          }
        }
      }(), jO = (0, gO.k)("hideCoordinates"), sO = (0, HO.k)("localPlayerAlive"), oO = !sO || RO;
      (0, kO.useEffect)((() => {
        sO || UO()
      }), [sO, UO]), (0, kO.useEffect)((() => {
        !oO && dO && EO || GO(!1)
      }), [oO, dO, EO, GO]);
      const iO = pO.on ? wO.j : wO.d,
        TO = fO ? wO.j : wO.d;
      return (0, lO.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, lO.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, lO.jsx)("span", {
            className: "WorldPanelTitle",
            children: QO("codeEditorWorld:title")
          }), "touch" === bO && !FO && (0, lO.jsx)(wO.d, {
            className: "WorldPanelButton",
            onClick: UO,
            children: QO("codeEditorWorld:backToCode")
          }), !oO && pO.allowed && !hO && (0, lO.jsx)(ZE.g, {
            tooltipInner: QO("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, lO.jsx)(iO, {
              className: "WorldPanelButton",
              ariaPressed: pO.on,
              ariaLabel: QO("codeEditorWorld:freeCamera"),
              onClick: pO.toggle,
              children: (0, lO.jsx)(mO.c, {
                name: "video"
              })
            })
          }), !oO && dO && (0, lO.jsx)(ZE.g, {
            tooltipInner: QO("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, lO.jsxs)(TO, {
              className: "WorldPanelButton",
              ariaPressed: fO,
              onClick: () => {
                UO(), GO(!fO)
              },
              children: [(0, lO.jsx)(mO.c, {
                name: "crosshairs"
              }), QO("codeEditorWorld:pick")]
            })
          })]
        }), !jO && (0, lO.jsx)(AE, {
          freeCamera: pO.on,
          picking: fO,
          hovered: ZO
        }), (0, lO.jsxs)("div", {
          ref: VO,
          className: KO()("WorldPanelSlot", {
            TouchControl: "touch" === bO,
            Picking: fO
          }),
          onPointerDown: OO => {
            0 !== OO.button || oO || fO || DO(OO.pointerType), vO(OO)
          },
          ...JO,
          children: [!oO && !fO && (0, lO.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !oO && "touch" !== bO && (0, lO.jsxs)("div", {
            className: "WorldPanelHint",
            children: [fO && QO(hO ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !fO && "none" === bO && !pO.on && QO(hO ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !fO && "none" === bO && pO.on && QO("codeEditorWorld:clickToFly"), "mouse" === bO && (0, lO.jsxs)(lO.Fragment, {
              children: [(0, lO.jsx)(YE.c, {
                noaAction: "OpenLobbyLeaderboard"
              }), QO("codeEditorWorld:backToCode")]
            })]
          }), oO && (0, lO.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, lO.jsx)("span", {
              children: QO(sO ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, lO.jsx)(wO.d, {
              onClick: VE.i,
              children: QO("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var kk = EO(4740);

    function Lk(OO) {
      let {
        Xh: yO,
        setWorld: EO,
        toggleWorld: kO,
        aiShown: LO,
        closeAi: zO
      } = OO;
      const {
        t: nO
      } = (0, cO.B)(), dO = LO ? "ai" : "hidden" !== yO ? "world" : "code", BO = [{
        value: "code",
        label: nO("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: nO("codeEditorWorld:title")
      }];
      LO && BO.push({
        value: "ai",
        label: nO("codeEditorWorld:aiPane")
      });
      return (0, lO.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, lO.jsx)(kk.c, {
          options: BO,
          value: dO,
          onChange: OO => {
            "world" !== OO ? (LO && zO(), EO("hidden")) : "hidden" === yO ? kO() : zO()
          },
          ariaLabel: nO("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var zk = EO(41612),
      nk = EO(41621),
      dk = EO(6033),
      Bk = EO(1235),
      Hk = EO(1245),
      Qk = EO(37715),
      hk = EO(37712);
    const Vk = {
        request: PE.b,
        wanted: () => (0, Hk.h)(Bk.c.stack())
      },
      tk = {
        request: PE.f,
        wanted: () => null !== Bk.c.topDialog()
      };
    var gk = EO(1745),
      wk = EO(2167);

    function bk() {
      return (0, gk.g)(), !0
    }

    function Dk(OO, yO) {
      const EO = (0, kO.useRef)(yO);
      EO.current = yO, (0, kO.useEffect)((() => {
        if (!OO) return;
        const yO = OO => {
          (0, tE.isTextEntry)(OO.target) && !(0, wk.c)(OO) && (0, DO.v)(OO.code) && (OO.stopPropagation(), OO.preventDefault(), function(OO) {
            const yO = EO => {
              EO.code === OO && ("keyup" === EO.type ? (window.removeEventListener("keydown", yO, !0), window.removeEventListener("keyup", yO, !0)) : EO.repeat && EO.stopPropagation())
            };
            window.addEventListener("keydown", yO, !0), window.addEventListener("keyup", yO, !0)
          }(OO.code), EO.current())
        };
        window.addEventListener("keydown", yO, !0);
        const kO = (0, VE.e)(bk);
        return () => {
          window.removeEventListener("keydown", yO, !0), kO()
        }
      }), [OO])
    }
    var Uk = EO(41623),
      Rk = EO(1787),
      Kk = EO(4067);
    const ck = (0, kO.lazy)((() => Promise.all([EO.e(355), EO.e(351), EO.e(354), EO.e(350), EO.e(116), EO.e(353), EO.e(352), EO.e(349)]).then((() => EO(54420))))),
      Fk = (0, kO.lazy)((() => Promise.all([EO.e(110), EO.e(112), EO.e(113), EO.e(111), EO.e(357)]).then((() => EO(54594))))),
      fk = (0, kO.lazy)((() => Promise.all([EO.e(355), EO.e(354), EO.e(116), EO.e(112), EO.e(113), EO.e(111), EO.e(353), EO.e(352), EO.e(114)]).then((() => EO(54597)))));

    function Gk(OO) {
      return dO.gameBridge.query("worldCodeAiChunk", OO)
    }

    function Zk() {
      return dO.gameBridge.query("worldCodeAiGameState", null)
    }

    function vk(OO) {
      const {
        gsUrl: yO,
        gameNameWithVariation: EO,
        lobbyName: kO
      } = By();
      return (0, hO.postJsonWithMetricsCookiesAndJsonResponse)(`${yO}/code/get-lobby-code`, QO.Ic["get-lobby-code"].toBuffer({
        gameNameWithVariation: EO,
        lobbyName: kO,
        path: OO
      }), {
        retries: 1
      })
    }

    function Jk(OO, yO) {
      void 0 !== OO && yO && (0, Rk.reportAnalyticsClick)({
        id: "code_editor.open",
        value: OO
      })
    }
    let pk = !1;
    const mk = [],
      jk = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      sk = (0, kO.memo)((function(OO) {
        var yO, EO, RO, oO;
        let {
          show: xO,
          onOpen: IO,
          onClose: YO,
          isLobbyCode: CO
        } = OO;
        const PO = (0, kO.useRef)(""),
          [rO, WO] = (0, kO.useState)(null),
          AO = (0, kO.useRef)(CO),
          [Oy, yy] = (0, kO.useState)({
            message: null,
            type: null
          }),
          [Ey, ky] = (0, kO.useState)(""),
          Ly = Oy.message ? Oy : {
            message: Ey,
            type: "warning"
          },
          [zy, dy] = (0, kO.useState)(!0),
          [Qy, hy] = (0, fy.i)(fy.h),
          [Vy, ty] = (0, fy.i)(fy.d),
          [gy, Ry] = (0, kO.useState)(!1),
          [Ky, cy] = (0, kO.useState)(!1),
          Fy = (0, kO.useRef)(null),
          Gy = (0, kO.useRef)(!1);
        (0, kO.useEffect)((() => {
          var OO;
          Ky && Gy.current && (Gy.current = !1, null === (OO = Fy.current) || void 0 === OO || OO.focus())
        }), [Ky]);
        const Zy = (0, zk.c)(),
          vy = (0, kO.useRef)(null),
          my = (0, kO.useRef)(null);
        (0, kO.useEffect)((() => {
          xO && iO.b && (vy.current = null)
        }), [xO]);
        const {
          worldPanelHud: jy
        } = (0, IE.r)(["worldPanelHud"]), sy = (0, Bk.h)(), oy = OO => {
          !xO || "Dh" === OO && CO && iO.b || (vy.current = OO, dE.current = !0)
        };
        (0, zO.g)("OpenReportMenu", (() => {
          oy("Dh")
        })), (0, zO.g)("OpenStoreFromCodeEditor", (() => {
          oy("store")
        })), (0, kO.useEffect)((() => {
          const OO = vy.current,
            yO = (0, Hk.r)(sy);
          null === OO || "Dh" === OO && ("makeReport" === yO || "makeDiscordReport" === yO) || "store" === OO && (iO.b ? sy.some((OO => "page" === OO.kind)) : null !== (0, Hk.u)(sy)) || (vy.current = null, sy.every((OO => "pause" === OO.kind)) ? CO ? (my.current = AE.current, LO.l.Bh("EditLobbyCode", {
            pos: rO
          })) : LO.l.Bh("EditCodeBlock", {
            pos: rO,
            canChangePos: AO.current
          }) : (0, JE.H)())
        }), [sy, CO, rO]), (0, kO.useEffect)((() => {
          if (xO) return () => {
            my.current = null
          }
        }), [xO]);
        const [iy, ly] = function() {
          const [OO, yO] = (0, kO.useState)(pk);
          return (0, zO.g)("CodeEditorAiHelperShown", (OO => {
            yO(OO)
          })), [OO, (0, kO.useCallback)((OO => {
            pk = OO, LO.l.Bh("CodeEditorAiHelperShown", OO)
          }), [])]
        }(), [Ty, uy] = (0, kO.useState)(null), [qy, xy] = (0, kO.useState)([]), [Ny, Iy] = (0, kO.useState)(0), [Yy, Xy] = (0, kO.useState)(0), [Cy, Py] = (0, kO.useState)(""), ry = (0, kO.useRef)(null), [Wy, Ay] = (0, kO.useState)(CO ? Uk.f : null), ey = CO || null !== rO, Sy = (0, gO.k)("canEditCode"), My = (0, gO.k)("canUseDevCreativeItems"), OE = (0, vE.j)("welcome"), yE = (0, vE.j)("docsOverview"), EE = yE ? "docsOverview" : "welcome", kE = null !== yE && void 0 !== yE ? yE : OE, LE = (0, vE.j)("aiHelperOverview"), zE = LE ? "aiHelperOverview" : "welcome", nE = null !== LE && void 0 !== LE ? LE : OE, dE = (0, kO.useRef)(!1), BE = (0, kO.useRef)(!1), HE = (0, kO.useRef)(null), [QE, hE] = (0, kO.useState)(""), [tE, gE] = (0, kO.useState)(!1), [wE, bE] = (0, kO.useState)(null), DE = (0, HO.k)("connectedGame"), UE = CO && Sy && "classic" === DE.gameNameWithVariation && !(0, FO.E)(DE.lobbyName), [cE, FE] = (0, kO.useState)(null), [fE, mE] = (0, kO.useState)({
          [fO.g]: ""
        }), [jE, sE] = (0, kO.useState)(void 0), oE = `${DE.gameNameWithVariation}/${DE.lobbyName}`;
        (0, kO.useEffect)((() => {
          sE(void 0)
        }), [oE]);
        const [lE, TE] = (0, kO.useState)({
          assets: {},
          revision: 0
        }), uE = (0, kO.useRef)(lE), qE = (0, kO.useCallback)((OO => {
          var yO;
          OO.revision < uE.current.revision || (uE.current = OO, TE(OO), ky(OO.startupError ? `Schematics could not load: ${OO.startupError}` : ""), null === (yO = lk.current) || void 0 === yO || yO.onLobbyFilesChanged({
            ...yk.current,
            ...(0, NO.k)(OO.assets)
          }))
        }), []), [xE, YE] = (0, kO.useState)(fO.g), [XE, aE] = (0, kO.useState)(null), [CE, PE] = (0, kO.useState)(null), rE = (0, kO.useRef)(!1), WE = (0, kO.useRef)(null), AE = (0, kO.useRef)(xE);
        AE.current = xE;
        const eE = (0, kO.useRef)(XE);
        eE.current = XE;
        const SE = XE ? null : wE,
          ME = SE && !SE.engineLocked ? SE.worldCodeEngine : null,
          Ok = (0, kO.useRef)(CE);
        Ok.current = CE;
        const yk = (0, kO.useRef)(fE);
        yk.current = fE;
        const kk = (0, kO.useRef)(null),
          gk = (0, kO.useRef)(null),
          [wk, Rk] = (0, kO.useState)(!1),
          sk = (0, SO.u)(),
          ik = (0, kO.useRef)([]),
          lk = (0, kO.useRef)(null),
          Tk = (0, kO.useRef)(null),
          uk = (0, kO.useRef)(null);

        function qk(OO) {
          yy(OO), clearTimeout(HE.current), HE.current = setTimeout((() => {
            yy({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const xk = (0, kO.useCallback)((function() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            rE.current && WE.current && (dO.gameBridge.send("sendCodeCollab", {
              gz: GO.d.Leave,
              wz: (0, GO.x)(WE.current),
              Ln: !!OO || null
            }), rE.current = !1, WE.current = null), FE(null)
          }), []),
          Nk = (0, kO.useCallback)((OO => {
            const yO = {
              kind: "lobby",
              path: OO
            };
            WE.current = yO, YE(OO), PO.current = "", dO.gameBridge.send("sendCodeCollab", {
              gz: GO.d.Join,
              wz: (0, GO.x)(yO)
            }), rE.current = !0
          }), []),
          Ik = (0, kO.useCallback)((OO => {
            var yO;
            const EO = null === (yO = Tk.current) || void 0 === yO ? void 0 : yO.collabState;
            return EO && "lobby" === EO.docKey.kind && EO.docKey.path === OO && AE.current === OO ? Promise.resolve({
              doc: EO.doc,
              version: EO.version,
              clientID: EO.clientID,
              docKey: EO.docKey,
              httpConfig: EO.httpConfig
            }) : new Promise(((yO, EO) => {
              const kO = setTimeout((() => {
                  ik.current = ik.current.filter((OO => OO !== LO)), EO(new Error(`Timed out joining ${OO}`))
                }), 15e3),
                LO = EO => {
                  "lobby" === EO.docKey.kind && EO.docKey.path === OO && (clearTimeout(kO), ik.current = ik.current.filter((OO => OO !== LO)), yO(EO))
                };
              ik.current.push(LO), AE.current !== OO ? (xk(!0), Nk(OO)) : rE.current || Nk(OO)
            }))
          }), [Nk, xk]),
          Yk = (0, kO.useCallback)((async function(OO, yO) {
            let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const kO = Date.now();
            let LO = OO in yk.current;
            for (; LO !== yO;) {
              if (Date.now() - kO > EO) throw new Error(`Timed out waiting for lobby path ${OO} present=${yO}`);
              await (0, MO.I)(50), LO = OO in yk.current
            }
          }), []),
          Xk = (0, kO.useCallback)((OO => {
            const yO = yk.current,
              EO = fO.g in yO && fO.i in yO;
            if (!(0, ZO.j)(OO) || EO) {
              if (AE.current === OO) {
                var kO;
                const LO = EO && (0, ZO.j)(OO) ? OO === fO.g ? fO.i : fO.g : null !== (kO = (0, ZO.e)(yO)) && void 0 !== kO ? kO : fO.g;
                gk.current = {
                  fromPath: OO,
                  toPath: LO
                }, YE(LO)
              }
              dO.gameBridge.send("sendCodeCollab", {
                gz: GO.d.DeleteFile,
                wz: (0, GO.x)({
                  kind: "lobby",
                  path: AE.current
                }),
                zn: OO
              })
            }
          }), []),
          ak = (0, kO.useCallback)((OO => {
            my.current = null, aE(null), PE(null), !CO || OO === AE.current && rE.current || (xk(!0), Nk(OO))
          }), [CO, xk, Nk]),
          Ck = (0, kO.useCallback)(((OO, yO) => {
            const EO = qO.h[OO],
              kO = EO && yO in EO.files ? yO : "index.ts";
            if (OO !== eE.current || kO !== Ok.current) {
              var LO;
              if (OO !== eE.current) null === (LO = lk.current) || void 0 === LO || LO.stopContinuousSync(), xk(!0);
              aE(OO), PE(kO)
            }
          }), [xk]),
          Pk = (0, kO.useCallback)((OO => {
            var yO;
            const EO = AE.current,
              kO = yk.current[EO],
              LO = rE.current && !eE.current && EO in OO && void 0 !== kO ? {
                ...OO,
                [EO]: kO
              } : OO;
            mE(LO);
            const zO = kk.current;
            if (zO && zO in OO) kk.current = null, zO !== AE.current && ak(zO);
            else if (!(AE.current in OO) && rE.current && !eE.current) {
              var nO;
              ak(null !== (nO = (0, ZO.e)(OO)) && void 0 !== nO ? nO : fO.g)
            }
            null === (yO = lk.current) || void 0 === yO || yO.onLobbyFilesChanged({
              ...LO,
              ...(0, NO.k)(uE.current.assets)
            })
          }), [ak]),
          rk = (0, kO.useCallback)((() => vk(AE.current).then((async OO => {
            if (!rE.current || !OO.files) return null;
            Pk(OO.files);
            const yO = await Hy({
              action: "state"
            });
            return qE(yO), {
              ...OO.files,
              ...(0, NO.k)(yO.assets)
            }
          })).catch((OO => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", OO), qk({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [Pk, qE]),
          Wk = () => {
            YO()
          },
          Ak = xO && (0, Kk.o)(sy);
        Dk(Ak, Wk), (0, kO.useEffect)((() => {
          if (ky(""), !xO || !CO) return;
          let OO = !1;
          return uE.current = {
            assets: {},
            revision: 0
          }, TE(uE.current), Hy({
            action: "state"
          }).then((yO => {
            OO || qE(yO)
          })).catch((yO => {
            console.error("Could not load project schematics", yO), OO || ky("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            OO = !0
          }
        }), [xO, CO, qE]);
        const ek = (0, kO.useCallback)((function() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            WE.current && dO.gameBridge.send("sendCodeCollab", {
              gz: GO.d.Submit,
              wz: (0, GO.x)(WE.current),
              ...OO ? {
                Rz: "keepOpen"
              } : {}
            })
          }), []),
          Sk = function() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === OE && ((0, JE.i)("exportButton"), dE.current = !0), (0, BO.h)(OO), BE.current = !0, Wk()
          },
          Mk = (0, kO.useCallback)((() => {
            if (!WE.current || "lobby" !== WE.current.kind) return;
            const OO = QE.trim();
            (0, vO.s)(OO) ? (dO.gameBridge.send("sendCodeCollab", {
              gz: GO.d.ReloadAsVariation,
              wz: (0, GO.x)(WE.current),
              Rz: OO
            }), gE(!1)) : qk({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [QE]),
          OL = (0, kO.useCallback)((OO => {
            dO.gameBridge.send("sendCodeCollab", {
              gz: GO.d.SetEngine,
              wz: (0, GO.x)({
                kind: "lobby",
                path: AE.current
              }),
              Rz: OO
            })
          }), []),
          yL = (0, kO.useCallback)((OO => {
            if (!eE.current && Sy && (AO.current || CO)) {
              if (CO) {
                var yO;
                const EO = (0, ZO.q)(yk.current, AE.current),
                  kO = (0, JO.n)(OO, EO);
                return PO.current = kO, mE((OO => ({
                  ...OO,
                  [AE.current]: kO
                }))), void(null === (yO = lk.current) || void 0 === yO || yO.onDocTextChanged(AE.current, kO))
              }
              PO.current = OO, Py(OO)
            }
          }), [Sy, CO]);
        (0, zO.g)("EditLobbyCode", (OO => {
          var yO;
          let {
            pos: EO,
            source: kO
          } = OO;
          bO.featureFlags.canSeePlayerWrittenText && CO && (xk(), WO(EO), PO.current = "", mE({
            [fO.g]: ""
          }), bE(null), YE(fO.g), aE(null), PE(null), kk.current = null, gk.current = null, null === (yO = lk.current) || void 0 === yO || yO.stopContinuousSync(), iO.b && (0, Hk.l)(Bk.c.stack(), nO.m.WORLD_CODE) || IO(), Jk(kO, iO.b || "lobbyCodeEditor" === (0, Hk.r)(Bk.c.stack())), Nk(fO.g))
        })), (0, zO.g)("EditCodeBlock", (OO => {
          let {
            pos: yO,
            canChangePos: EO,
            source: kO
          } = OO;
          if (bO.featureFlags.canSeePlayerWrittenText && !CO)
            if (xk(), null !== yO && (yO = [...yO]), WO(yO), AO.current = EO, null !== yO) {
              var LO;
              PO.current = "", Py(""), IO(), Jk(kO, "codeEditor" === (null === (LO = Bk.c.topDialog()) || void 0 === LO ? void 0 : LO.menu));
              const OO = {
                  kind: "codeBlock",
                  pos: yO
                },
                zO = (0, GO.x)(OO);
              ry.current !== zO && (ry.current = zO, xy([]), Xy(Ny)), Ay((0, Uk.e)(zO, [yO[0], yO[1], yO[2]], !!EO)), WE.current = OO, dO.gameBridge.send("sendCodeCollab", {
                gz: GO.d.Join,
                wz: (0, GO.x)(OO)
              }), rE.current = !0
            } else xO && YO()
        })), (0, zO.g)("codeCollabRejoin", (OO => {
          const yO = WE.current ? (0, GO.x)(WE.current) : null;
          yO && OO.docKey === yO && (PO.current = OO.doc, CO || Py(OO.doc), FE((yO => yO ? {
            ...yO,
            doc: OO.doc,
            version: OO.version,
            clientID: (0, uO.g)()
          } : yO)))
        })), (0, zO.g)("codeCollab", (OO => {
          var yO;
          const EO = WE.current ? (0, GO.x)(WE.current) : null;
          if (OO.type === GO.e.LobbyFilesChanged && CO) {
            if ("string" !== typeof OO.files) return void rk();
            try {
              Pk(JSON.parse(OO.files))
            } catch (BO) {
              console.error("[CodeCollab] Failed to parse lobby files", BO), rk()
            }
            return
          }
          if (OO.type === GO.e.EngineSettings && CO) return void bE(by(OO.engineSettings));
          const kO = OO.type === GO.e.Joined ? (0, GO.i)(OO.docKey) : null,
            zO = CO && "lobby" === (null === (yO = WE.current) || void 0 === yO ? void 0 : yO.kind) && (0, ZO.j)(WE.current.path) && "lobby" === (null === kO || void 0 === kO ? void 0 : kO.kind) && (0, ZO.j)(kO.path);
          if (!EO || OO.docKey === EO || zO)
            if (OO.type !== GO.e.ForceClose) {
              if (xO)
                if (OO.type === GO.e.Joined) {
                  var nO;
                  const HO = JSON.parse(OO.peers),
                    VO = OO.existingCursors ? JSON.parse(OO.existingCursors) : [],
                    tO = (0, uO.g)(),
                    gO = By(),
                    {
                      gsUrl: wO,
                      gameNameWithVariation: bO,
                      lobbyName: DO
                    } = gO,
                    UO = null !== (nO = (0, GO.i)(OO.docKey)) && void 0 !== nO ? nO : WE.current;
                  UO && (WE.current = UO, "lobby" === UO.kind && (YE(UO.path), AE.current = UO.path));
                  const RO = UO || (CO ? {
                    kind: "lobby",
                    path: AE.current
                  } : {
                    kind: "codeBlock",
                    pos: rO
                  });

                  function KO(yO) {
                    var EO, kO;
                    if (yO.schematicId && sE(yO.schematicId), !rE.current) return;
                    const LO = null !== (EO = yO.code) && void 0 !== EO ? EO : "",
                      zO = null !== (kO = yO.collabVersion) && void 0 !== kO ? kO : 0;
                    PO.current = LO, CO || Py(LO), CO && yO.files ? mE(yO.files) : CO && mE((OO => ({
                      ...OO,
                      [AE.current]: LO
                    })));
                    const nO = {
                      doc: LO,
                      version: zO,
                      clientID: tO,
                      docKey: RO,
                      peers: HO,
                      editorCount: OO.editorCount,
                      existingCursors: VO,
                      httpConfig: gO
                    };
                    if (FE(nO), "lobby" === RO.kind) {
                      var dO;
                      const OO = {
                        doc: LO,
                        version: zO,
                        clientID: tO,
                        docKey: RO,
                        httpConfig: gO
                      };
                      for (const yO of [...ik.current]) yO(OO);
                      null === (dO = lk.current) || void 0 === dO || dO.startWhenReady()
                    }
                    yO.canSeeCode ? (clearTimeout(HE.current), yy({
                      message: null,
                      type: null
                    })) : function(OO) {
                      clearTimeout(HE.current), yy(OO)
                    }(jk);
                    const BO = my.current;
                    my.current = null, CO && BO && yO.files && BO in yO.files && BO !== AE.current && ak(BO)
                  }
                  CO ? vk(AE.current).then(KO).catch((OO => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", OO), xk()
                  })) : (0, hO.postJsonWithMetricsCookiesAndJsonResponse)(`${wO}/code/get-code-block`, QO.Ic["get-code-block"].toBuffer({
                    gameNameWithVariation: bO,
                    lobbyName: DO,
                    pos: rO
                  }), {
                    retries: 1
                  }).then(KO).catch((OO => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", OO), xk()
                  }))
                } else if (OO.type === GO.e.Presence) {
                if (!EO) return;
                const cO = JSON.parse(OO.peers);
                FE((yO => yO ? {
                  ...yO,
                  peers: cO,
                  editorCount: OO.editorCount
                } : yO))
              }
            } else {
              var dO;
              if (!EO) return;
              xO && CO && "keptOpen" === OO.updates && LO.l.Bh("CodeEditorKeepEdits");
              const FO = WE.current;
              rE.current = !1, WE.current = null, FE(null);
              if (!CO || "close" === OO.updates) return (0, dk.j)(), void(xO && YO());
              if (!xO) return;
              const vO = yk.current,
                JO = gk.current;
              gk.current = null;
              const pO = "lobby" === (null === FO || void 0 === FO ? void 0 : FO.kind) && FO.path === (null === JO || void 0 === JO ? void 0 : JO.fromPath),
                mO = JO && (pO || JO.toPath in vO || (0, ZO.j)(JO.toPath)) ? JO.toPath : AE.current in vO ? AE.current : null !== (dO = (0, ZO.e)(vO)) && void 0 !== dO ? dO : fO.g;
              Nk(mO)
            }
        })), (0, zO.g)("WorldLinkedSchematic", (OO => {
          sE(OO)
        })), (0, zO.g)("refetchCode", (() => {
          bO.featureFlags.canSeePlayerWrittenText && xO && rE.current && (Sy || (xk(), CO ? LO.l.Bh("EditLobbyCode", {
            pos: rO
          }) : LO.l.Bh("EditCodeBlock", {
            pos: rO,
            canChangePos: AO.current
          })))
        }));
        const EL = (0, kO.useCallback)((() => {
            xO && (Ry(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [xO]),
          kL = (0, kO.useCallback)((() => {
            Ry(!1)
          }), []);
        (0, kO.useEffect)((() => {
          xO && Sy && ("docsButton" === kE && gy ? (0, JE.i)("docsButton") : kE && JE.l.includes(kE) && !gy && (Ry(!0), ly(!1)))
        }), [xO, Sy, kE, gy, ly]);
        const LL = (0, kO.useCallback)((() => {
          ly(!1)
        }), [ly]);
        (0, kO.useEffect)((() => {
          xO && Sy && ey && ("aiHelperButton" === nE && iy ? (0, JE.i)("aiHelperButton") : nE && JE.e.includes(nE) && !iy && (ly(!0), Ry(!1)))
        }), [xO, Sy, ey, nE, iy, ly]), (0, kO.useEffect)((() => {
          if (!Ak || !Sy) return;
          const OO = CO ? "worldCode" : "codeBlock";
          return (0, JE.K)(OO, !0), () => {
            (0, JE.K)(OO, !1)
          }
        }), [Ak, Sy, CO]), (0, kO.useEffect)((() => {
          if (xO) return () => {
            dE.current ? dE.current = !1 : (0, JE.H)()
          }
        }), [xO]), (0, kO.useEffect)((() => {
          (0, JE.N)("exportButton", !!My)
        }), [My]);
        const {
          t: zL
        } = (0, cO.B)(), nL = !iy && Ny > Yy, dL = nL ? wO.N : wO.A, BL = (0, kO.useCallback)(((OO, yO) => {
          LO.l.Bh("CodeEditorGoToLine", {
            path: OO,
            line: yO
          }), ak(OO)
        }), [ak]), HL = (0, kO.useCallback)((OO => {
          uk.current = OO
        }), []), QL = function(OO, yO) {
          const [EO, LO] = (0, kO.useState)(null);
          return (0, kO.useEffect)((() => {
            if (!yO) return void LO(null);
            let EO = !1;
            return eO(OO).then((OO => {
              EO || LO(OO)
            }), (OO => {
              console.error("[CodeEditor] could not collect the imported plugins", OO), EO || LO(null)
            })), () => {
              EO = !0
            }
          }), [OO, yO]), EO
        }(fE, xO);
        (0, kO.useEffect)((() => {
          QL && XE && !QL.includes(XE) && (aE(null), PE(null), CO && !rE.current && Nk(AE.current))
        }), [XE, QL, CO, Nk]), Tk.current = {
          collabState: cE,
          ensureJoinedPath: Ik,
          waitForLobbyPath: Yk,
          pullLobbyFiles: rk,
          t: zL,
          canEditCode: !!Sy
        }, lk.current || (lk.current = new ny({
          getLobbyFiles: () => ({
            ...yk.current,
            ...(0, NO.k)(uE.current.assets)
          }),
          deleteSchematic: async OO => {
            const yO = await Hy({
              action: "remove",
              path: OO,
              expectedRevision: uE.current.revision
            });
            qE(yO)
          },
          getActivePath: () => AE.current,
          getCollabSnapshot: () => {
            var OO;
            if (eE.current) return null;
            const yO = null === (OO = Tk.current) || void 0 === OO ? void 0 : OO.collabState;
            return yO ? {
              doc: yO.doc,
              version: yO.version,
              clientID: yO.clientID,
              docKey: yO.docKey,
              httpConfig: yO.httpConfig
            } : null
          },
          replaceActiveDoc: (OO, yO) => {
            var EO, kO;
            return null !== (EO = null === (kO = uk.current) || void 0 === kO ? void 0 : kO.call(uk, OO, yO)) && void 0 !== EO && EO
          },
          ensureJoined: OO => Tk.current.ensureJoinedPath(OO),
          createFile: (OO, yO) => {
            !1 !== (null === yO || void 0 === yO ? void 0 : yO.focus) && (kk.current = OO), dO.gameBridge.send("sendCodeCollab", {
              gz: GO.d.CreateFile,
              wz: (0, GO.x)({
                kind: "lobby",
                path: AE.current
              }),
              zn: OO
            })
          },
          renameFile: (OO, yO) => {
            const EO = (0, GO.x)({
              kind: "lobby",
              path: AE.current
            });
            AE.current === OO && (gk.current = {
              fromPath: OO,
              toPath: yO
            }, YE(yO)), dO.gameBridge.send("sendCodeCollab", {
              gz: GO.d.RenameFile,
              wz: EO,
              zn: OO,
              nn: yO
            })
          },
          deleteFile: OO => {
            Xk(OO)
          },
          waitForLobbyPath: (OO, yO, EO) => Tk.current.waitForLobbyPath(OO, yO, EO),
          pullLobbyFiles: () => Tk.current.pullLobbyFiles(),
          setMessage: (OO, yO) => {
            qk({
              message: OO,
              type: yO
            })
          },
          onUnlinked: () => {
            Rk(!1)
          },
          t: OO => Tk.current.t(OO),
          canEditCode: () => Tk.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: OO,
              lobbyName: yO
            } = dO.gameBridge.latest("connectedGame");
            return (0, SO.i)(OO, yO)
          }
        }));
        const hL = (0, kO.useCallback)((async OO => {
            const yO = lk.current;
            if (!yO) return !1;
            try {
              return await yO.writeLobbyFiles(OO)
            } catch (EO) {
              return console.error("World Code AI: couldn't write the change", EO), !1
            }
          }), []),
          VL = (0, kO.useCallback)((async OO => {
            var yO, EO;
            const kO = null === (yO = OO.find((OO => OO.path === nk.e))) || void 0 === yO ? void 0 : yO.text,
              LO = WE.current;
            return void 0 !== kO && "codeBlock" === (null === LO || void 0 === LO ? void 0 : LO.kind) && (!(null === (EO = uk.current) || void 0 === EO || !EO.call(uk, (0, GO.x)(LO), kO)) && (PO.current = kO, Py(kO), !0))
          }), []),
          tL = (0, kO.useCallback)((async () => {
            try {
              var OO, yO;
              const EO = await vk(fO.g);
              return !1 === EO.canSeeCode ? null : null !== (OO = EO.files) && void 0 !== OO ? OO : {
                [fO.g]: null !== (yO = EO.code) && void 0 !== yO ? yO : ""
              }
            } catch (EO) {
              return console.error("World Code AI: couldn't read World Code for a code block", EO), null
            }
          }), []),
          gL = (0, kO.useMemo)((() => ({
            [nk.e]: Cy
          })), [Cy]),
          wL = (0, kO.useCallback)(((OO, yO) => {
            LO.l.Bh("CodeEditorGoToLine", {
              path: nk.e,
              line: yO
            })
          }), []);
        (0, kO.useEffect)((() => {
          iy && xO && Xy(Ny)
        }), [iy, xO, Ny]);
        const bL = (0, kO.useCallback)((() => {
            var OO, yO;
            ek();
            const EO = (0, bO.isTouchscreen)() ? "open World Code again" : `press ${null!==(OO=null===(yO=DO.w.OpenCodeEditor)||void 0===yO?void 0:yO[0])&&void 0!==OO?OO:"F8"}`,
              kO = CO ? `\ud83e\udd16 Try out your change, then ${EO} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            LO.l.Bh("chat", {
              content: [{
                str: kO,
                style: {
                  color: pO.v.cyanUiText
                }
              }]
            })
          }), [ek, CO]),
          DL = (0, kO.useCallback)((OO => {
            const yO = rO,
              EO = AO.current;
            CO || !yO || dO.gameBridge.lookup("codeBlockClickable", yO) ? (0, dk.m)(OO, {
              submit: () => {
                ek(), LO.l.Bh("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: pO.v.cyanUiText
                    }
                  }]
                }), !CO && yO && setTimeout((() => {
                  dO.gameBridge.send("clickCodeBlock", yO)
                }), 1e3)
              },
              reopen: () => {
                (0, VE.o)() || (CO ? LO.l.Bh("EditLobbyCode", {
                  pos: yO
                }) : LO.l.Bh("EditCodeBlock", {
                  pos: yO,
                  canChangePos: EO
                }))
              }
            }) : bL()
          }), [ek, CO, rO, bL]),
          UL = (0, kO.useCallback)((() => {
            ly(!1)
          }), [ly]),
          RL = (0, kO.useRef)(Wk);
        RL.current = Wk;
        const KL = (0, kO.useCallback)((function(OO) {
            let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            LO.l.Bh("WorldCodeAiDraft", {
              text: OO,
              send: yO
            }), iO.b || RL.current(), LO.l.Bh("EditLobbyCode", {
              pos: rO
            })
          }), [rO]),
          cL = (0, kO.useCallback)((OO => {
            (!iO.b || OO.codeBlock && !CO) && RL.current(), OO.codeBlock ? LO.l.Bh("EditCodeBlock", {
              pos: [...OO.pos],
              canChangePos: OO.canChangePos
            }) : LO.l.Bh("EditLobbyCode", {
              pos: rO
            })
          }), [rO, CO]);
        (0, zO.g)("WorldCodeAiDraft", (OO => {
          CO && (uy(OO), ly(!0))
        }));
        const FL = !!Sy && !!kE && JE.l.includes(kE),
          fL = !!Sy && !!nE && JE.e.includes(nE);
        (0, kO.useEffect)((() => {
          xO && iy && ey && !FL && Ry(!1)
        }), [xO, iy, ey, FL]);
        const GL = (0, kO.useCallback)((() => {
            ly(!1), Ry(!1)
          }), [ly]),
          {
            Xh: ZL,
            setWorld: vL,
            toggleWorld: JL
          } = function(OO) {
            let {
              showAi: yO,
              showDocs: EO,
              showChat: LO,
              hideOtherRightPanels: zO
            } = OO;
            const [nO, dO] = (0, kO.useState)("hidden"), BO = (0, kO.useRef)(null), HO = (0, kO.useCallback)((() => {
              BO.current = null, dO((OO => "hidden" === OO ? OO : (0, Jy.e)() ? "hidden" : "shown"))
            }), []);
            (0, kO.useEffect)((() => {
              (yO || EO) && HO()
            }), [yO, EO, HO]), (0, kO.useEffect)((() => {
              LO && HO()
            }), [LO, HO]);
            const QO = "hidden" !== nO && (0, Jy.e)();
            (0, kO.useLayoutEffect)((() => {
              if (QO) {
                const OO = document.activeElement;
                OO instanceof HTMLElement && OO.closest(".cm-content") && (BO.current = OO, OO.blur())
              } else {
                var OO;
                null === (OO = BO.current) || void 0 === OO || OO.focus(), BO.current = null
              }
            }), [QO]);
            const hO = (0, kO.useCallback)((() => {
              "hidden" === nO ? (dO("shown"), (0, Jy.e)() && zO()) : dO("hidden")
            }), [nO, zO]);
            return {
              Xh: nO,
              setWorld: dO,
              toggleWorld: hO
            }
          }({
            showAi: iy,
            showDocs: gy,
            showChat: Ky,
            hideOtherRightPanels: GL
          }),
          pL = (0, kO.useCallback)((() => {
            vL("hidden")
          }), [vL]),
          mL = (0, kO.useCallback)((() => {
            cy(!1)
          }), []),
          jL = iy && null !== Wy && ey,
          sL = (0, kO.useCallback)((() => {
            uy(null)
          }), []),
          [oL, iL] = (0, kO.useState)(null);
        (0, zO.g)("WorldCodeAiSelection", (OO => {
          xO && (iL(OO), ly(!0), Ry(!1))
        }));
        const lL = (0, kO.useCallback)((() => {
          iL(null)
        }), []);
        (0, zO.g)("chat", (OO => {
          let {
            content: yO
          } = OO;
          if (!CO && null === ry.current) return;
          const EO = Array.isArray(yO) ? yO : [yO],
            kO = EO.some((OO => {
              var yO;
              return (null === OO || void 0 === OO || null === (yO = OO.style) || void 0 === yO ? void 0 : yO.color) === pO.v.redUiText
            })),
            LO = EO.map((OO => {
              var yO;
              const EO = null !== (yO = null === OO || void 0 === OO ? void 0 : OO.str) && void 0 !== yO ? yO : OO;
              return "string" === typeof EO ? EO : ""
            })).join("");
          kO && /world code|error/i.test(LO) && (xy((OO => [...OO, LO].slice(-10))), Iy((OO => OO + 1)), (0, dk.f)(LO))
        })), (0, kO.useEffect)((() => {
          if (!xO || !CO || !sk) return;
          let OO = !1;
          return (async (yO, EO) => {
            const kO = await (null === (yO = lk.current) || void 0 === yO ? void 0 : yO.tryRestoreHandle());
            !OO && kO && (Rk(!0), null === (EO = lk.current) || void 0 === EO || EO.startWhenReady())
          })(), () => {
            OO = !0
          }
        }), [xO, CO, sk]), (0, kO.useEffect)((() => {
          var OO;
          xO || (null === (OO = lk.current) || void 0 === OO || OO.stopContinuousSync(), xk(!1), BE.current && (BE.current = !1, dO.gameBridge.send("sendChatMessage", {
            Rd: "//export",
            channelName: null
          })))
        }), [xO, xk]);
        const TL = (0, kO.useCallback)((async () => {
            if (sk && lk.current) try {
              if (!await lk.current.linkFolder()) return;
              Rk(!0), await lk.current.startWhenReady()
            } catch (OO) {
              console.error("[WorldCodeDirectorySync] Link failed", OO), qk({
                message: zL("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [sk, zL]),
          uL = (0, kO.useCallback)((async () => {
            lk.current && await lk.current.unlinkFolder()
          }), []),
          qL = (0, kO.useCallback)((() => {
            sk ? wk ? uL() : TL() : sO.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: XO.b
            })
          }), [sk, wk, TL, uL]),
          xL = {
            chat: Ky && Zy,
            worldView: "hidden" !== ZL,
            docs: gy,
            ai: jL
          },
          NL = RE(py.filter((OO => xL[OO]))),
          IL = OO => NL.includes(OO),
          YL = IL("worldView") && !(CO && iO.b && null !== (0, Hk.D)(sy)),
          XL = OO => xL[OO] && !IL(OO),
          aL = (OO, yO) => () => {
            XL(OO) ? ay(OO) : yO()
          },
          CL = FL && XL("docs") ? "docs" : fL && XL("ai") && "ai";
        (0, kO.useEffect)((() => {
          CL && ay(CL)
        }), [CL]);
        const PL = (0, lO.jsx)(Ek, {
            shown: ZL,
            inView: YL,
            setShown: vL,
            canInsertCode: !!Sy && !XE,
            unlock: CO && iO.b ? Vk : tk
          }),
          rL = (0, lO.jsx)(kO.Suspense, {
            fallback: (0, lO.jsx)("div", {
              className: "DocsPanel",
              children: (0, lO.jsx)(UO.d, {})
            }),
            children: (0, lO.jsx)(Fk, {
              popOutDocs: EL,
              hideDocs: kL,
              tutorialEnabled: !!Sy
            })
          }),
          WL = jL && (0, lO.jsx)(kO.Suspense, {
            fallback: (0, lO.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, lO.jsx)(UO.d, {})
            }),
            children: (0, lO.jsx)(fk, {
              target: Wy,
              chatKey: `${DE.gameNameWithVariation}/${DE.lobbyName}/aiHelper`,
              historyKey: `${DE.gameNameWithVariation}/${DE.lobbyName}/${Wy.key}`,
              schematicId: jE,
              files: Wy.codeBlock ? gL : fE,
              activePath: Wy.codeBlock ? nk.e : xE,
              canEdit: !!Sy && (Wy.codeBlock ? !!AO.current : !XE),
              isLoaded: null !== cE,
              errors: qy,
              errorCount: Ny,
              applyFiles: Wy.codeBlock ? VL : hL,
              submit: bL,
              testRun: DL,
              close: UL,
              goToLine: Wy.codeBlock ? wL : BL,
              openWorldCode: Wy.codeBlock ? KL : void 0,
              readWorldCode: Wy.codeBlock ? tL : void 0,
              viewChunk: Gk,
              viewGameState: Zk,
              openTarget: Sy ? cL : void 0,
              draft: Ty,
              onDraftUsed: sL,
              selection: oL,
              onSelectionUsed: lL
            }, Wy.key)
          }),
          AL = CO && "hidden" !== ZL,
          eL = {
            CodeEditorLight: Qy,
            WorldShown: YL,
            WorldTouchControl: "touchControls" === jy,
            ButtonsWrapUpright: iO.b
          },
          SL = (0, lO.jsxs)(lO.Fragment, {
            children: [(0, lO.jsx)(ZE.g, {
              tooltipInner: zL(My ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: My ? void 0 : 0,
              hideTooltip: "exportButton" === OE,
              children: (0, lO.jsx)(vE.g, {
                tutorial: "welcome",
                step: "exportButton",
                text: zL("codeEditor:tutorialExport"),
                enabled: !!Sy,
                children: (0, lO.jsx)(wO.j, {
                  className: "CodeEditorButton",
                  disabled: !My,
                  onClick: () => {
                    Sk()
                  },
                  padDestructive: !0,
                  children: zL("codeEditor:exportWorld")
                })
              })
            }), My && Date.now() < Date.UTC(2027, 0, 1) && (0, lO.jsx)(iE, {
              onExport: Sk
            }), (0, lO.jsx)(Lk, {
              Xh: ZL,
              setWorld: vL,
              toggleWorld: JL,
              aiShown: jL,
              closeAi: UL
            })]
          }),
          ML = Sy && (0, lO.jsx)(ZE.g, {
            tooltipInner: zL("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === OE,
            children: (0, lO.jsx)(vE.g, {
              tutorial: "welcome",
              step: "helpButton",
              text: zL("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, lO.jsx)(wO.d, {
                className: "CodeEditorHelpButton",
                ariaLabel: zL("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, JE.i)("helpButton"), sO.NotificationProvider.showCustomPopup({
                    body: OO => (0, lO.jsx)(pE, {
                      close: OO
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: XO.b
                  })
                },
                children: (0, lO.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, lO.jsx)(mO.c, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          Oz = (0, lO.jsxs)(lO.Fragment, {
            children: [(0, lO.jsx)(vE.d, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: zL("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!Sy && !CO
            }), (0, lO.jsx)(vE.d, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, lO.jsxs)(lO.Fragment, {
                children: [(0, lO.jsx)("p", {
                  children: zL("codeEditor:tutorialWorldCodeWelcome")
                }), (0, lO.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, lO.jsx)("li", {
                    children: zL("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, lO.jsx)("li", {
                    children: zL("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, lO.jsx)("li", {
                    children: zL("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!Sy && CO
            }), (0, lO.jsx)(TO, {
              peers: null !== (yO = null === cE || void 0 === cE ? void 0 : cE.peers) && void 0 !== yO ? yO : []
            }), (0, lO.jsxs)("div", {
              className: KO()("CodeEditorMainArea", {
                WorldCovers: YL && "expanded" === ZL,
                WorldCoversWhenNarrow: YL && "shown" === ZL
              }),
              children: [(0, lO.jsxs)(KE, {
                panels: {
                  chat: xL.chat && {
                    content: (0, lO.jsx)(NE, {
                      inputRef: Fy
                    }),
                    close: mL
                  },
                  worldView: xL.worldView && {
                    content: PL,
                    close: pL
                  },
                  docs: xL.docs && {
                    content: rL,
                    close: FL ? void 0 : kL
                  },
                  ai: xL.ai && {
                    content: WL,
                    close: fL ? void 0 : UL
                  }
                },
                worldExpanded: "expanded" === ZL,
                children: [CO && (0, lO.jsx)(aO, {
                  schematics: lE.assets,
                  onManageSchematic: OO => {
                    Sy && sO.NotificationProvider.showCustomPopup({
                      body: yO => (0, lO.jsx)(wy, {
                        initialPath: OO,
                        onChanged: qE,
                        onClose: yO
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: XO.b
                    })
                  },
                  files: fE,
                  activePath: xE,
                  canEdit: !!Sy,
                  directoryLinked: wk,
                  pluginNames: null !== QL && void 0 !== QL ? QL : mk,
                  activePluginName: XE,
                  activePluginFile: CE,
                  onSelect: ak,
                  onSelectPlugin: Ck,
                  onToggleDirectorySync: qL,
                  onCreate: OO => {
                    kk.current = OO, dO.gameBridge.send("sendCodeCollab", {
                      gz: GO.d.CreateFile,
                      wz: (0, GO.x)({
                        kind: "lobby",
                        path: AE.current
                      }),
                      zn: OO
                    })
                  },
                  onRename: (OO, yO) => {
                    AE.current === OO && (gk.current = {
                      fromPath: OO,
                      toPath: yO
                    }, YE(yO)), dO.gameBridge.send("sendCodeCollab", {
                      gz: GO.d.RenameFile,
                      wz: (0, GO.x)({
                        kind: "lobby",
                        path: AE.current
                      }),
                      zn: OO,
                      nn: yO
                    })
                  },
                  onRenameFolder: (OO, yO) => {
                    const [EO] = (0, ZO.n)([AE.current], OO, yO);
                    EO && (gk.current = {
                      fromPath: EO[0],
                      toPath: EO[1]
                    }, YE(EO[1])), dO.gameBridge.send("sendCodeCollab", {
                      gz: GO.d.RenameFolder,
                      wz: (0, GO.x)({
                        kind: "lobby",
                        path: AE.current
                      }),
                      zn: OO,
                      nn: yO
                    })
                  },
                  onDelete: Xk
                }), (0, lO.jsx)(kO.Suspense, {
                  fallback: (0, lO.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, lO.jsx)(UO.d, {})
                  }),
                  children: (0, lO.jsx)(ck, {
                    isLobbyCode: CO,
                    code: cE ? cE.doc : PO.current,
                    files: CO ? fE : void 0,
                    activePath: CO ? xE : void 0,
                    pluginName: XE,
                    pluginFile: CE,
                    pluginSource: XE && CE ? null === (EO = qO.h[XE]) || void 0 === EO ? void 0 : EO.files[CE] : void 0,
                    onChange: yL,
                    canEditCode: Sy,
                    setTemporaryMessage: qk,
                    onEscape: bk,
                    showTooltips: zy,
                    lightMode: Qy,
                    collabState: cE,
                    setActiveDocReplacer: HL,
                    showAiHints: ey && Vy,
                    canAiChangeCode: !!Sy && (CO || !!AO.current),
                    onRemoteDocChange: OO => {
                      var yO;
                      (PO.current = OO, CO) ? (mE((yO => ({
                        ...yO,
                        [AE.current]: OO
                      }))), null === (yO = lk.current) || void 0 === yO || yO.onDocTextChanged(AE.current, OO)) : Py(OO)
                    }
                  })
                })]
              }), (0, lO.jsx)("div", {
                className: KO()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !Ly.message,
                  CodeEditorMessageSuccess: "success" === Ly.type
                }),
                children: Ly.message && (0, lO.jsx)(VO.b, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: Ly.message
                })
              })]
            }), !CO && Sy && AO.current && (0, lO.jsx)(Dy, {
              length: Cy.length
            }), CO && Sy && !XE && (0, lO.jsx)(Dy, {
              length: null !== (RO = null === (oO = fE[xE]) || void 0 === oO ? void 0 : oO.length) && void 0 !== RO ? RO : 0,
              worldCodeOtherFilesLength: (0, ZO.q)(fE, xE)
            }), (null === SE || void 0 === SE ? void 0 : SE.fallback) && (0, lO.jsx)(Uy, {
              fallback: SE.fallback,
              onGoToLine: BL
            }), (0, lO.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, lO.jsx)(ZE.g, {
                tooltipInner: zL(Qy ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, lO.jsx)(wO.d, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: zL(Qy ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    hy(!Qy)
                  },
                  children: (0, lO.jsx)(mO.c, {
                    name: Qy ? "moon" : "sun-bright"
                  })
                })
              }), (0, lO.jsx)(ZE.g, {
                tooltipInner: zL(AL ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, lO.jsx)(wO.j, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    ek(AL), AL && ay("worldView")
                  },
                  padDefaultFocus: !0,
                  children: zL("codeEditor:submitCode")
                })
              }), (0, lO.jsx)(ZE.g, {
                tooltipInner: IL("docs") ? zL("codeEditor:hideDocsTooltip") : zL("codeEditor:showDocsTooltip"),
                placement: "top",
                hideTooltip: "docsButton" === kE || "hideDocsButton" === kE,
                children: (0, lO.jsx)(vE.g, {
                  tutorial: EE,
                  step: gy ? "hideDocsButton" : "docsButton",
                  text: zL(gy ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!Sy,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: gy && "welcome" === EE ? kL : void 0,
                  children: (0, lO.jsx)(wO.A, {
                    className: "CodeEditorButton",
                    onClick: aL("docs", (() => {
                      (0, JE.i)(gy ? "hideDocsButton" : "docsButton"), Ry(!gy), ly(!1)
                    })),
                    children: IL("docs") ? zL("codeEditor:hideDocs") : zL("codeEditor:showDocs")
                  })
                })
              }), ey && (0, lO.jsx)(vE.g, {
                tutorial: zE,
                step: iy ? "hideAiHelperButton" : "aiHelperButton",
                text: zL(iy ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === zE ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!Sy,
                placement: "top",
                waitForClick: !0,
                onPrevious: iy && "welcome" === zE ? LL : void 0,
                children: (0, lO.jsx)(dL, {
                  className: "CodeEditorButton",
                  onClick: aL("ai", (() => {
                    (0, JE.i)(iy ? "hideAiHelperButton" : "aiHelperButton"), ly(!iy), Ry(!1)
                  })),
                  children: iy && !XL("ai") ? "Hide AI Helper" : nL ? "Fix error with AI" : "AI Helper"
                })
              }), Zy && (0, lO.jsx)(ZE.g, {
                tooltipInner: IL("chat") ? zL("codeEditorChat:hideChatTooltip") : zL("codeEditorChat:showChatTooltip"),
                placement: "top",
                children: (0, lO.jsx)(wO.A, {
                  className: "CodeEditorButton",
                  onClick: aL("chat", (() => {
                    Gy.current = !Ky, cy(!Ky)
                  })),
                  children: IL("chat") ? zL("codeEditorChat:hideChat") : zL("codeEditorChat:showChat")
                })
              }), (0, lO.jsx)(ZE.g, {
                tooltipInner: zL(YL ? "codeEditorWorld:hideWorldTooltip" : "codeEditorWorld:showWorldTooltip"),
                placement: "top",
                children: (0, lO.jsx)(wO.A, {
                  className: "CodeEditorButton CodeEditorWorldButton",
                  onClick: aL("worldView", JL),
                  children: zL(YL ? "codeEditorWorld:hideWorld" : "codeEditorWorld:showWorld")
                })
              }), (0, lO.jsx)(ZE.g, {
                tooltipInner: zL("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, lO.jsx)(wO.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    LO.l.Bh("FormatCode")
                  },
                  children: zL("codeEditor:formatCode")
                })
              }), (0, lO.jsx)(ZE.g, {
                tooltipInner: zL("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, lO.jsx)(wO.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(PO.current).then((() => {
                      qk({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      qk({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: zL("codeEditor:copyCode")
                })
              }), (0, lO.jsx)(ZE.g, {
                tooltipInner: zL(zy ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, lO.jsx)(wO.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    dy(!zy)
                  },
                  children: zL(zy ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !CO && (0, lO.jsx)(ZE.g, {
                tooltipInner: zL("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === OE,
                children: (0, lO.jsx)(vE.g, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: zL("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!Sy,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, lO.jsx)(wO.A, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === OE && ((0, JE.i)("worldCodeButton"), dE.current = !0), iO.b || Wk(), LO.l.Bh("EditLobbyCode", {
                        pos: rO
                      })
                    },
                    children: zL("codeEditor:worldCode")
                  })
                })
              }), (UE || ME || ey) && (0, lO.jsx)(ZE.g, {
                tooltipInner: zL("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, lO.jsx)(wO.d, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    gE(!0)
                  },
                  children: (0, lO.jsx)(mO.c, {
                    name: "ellipsis"
                  })
                })
              })]
            }), tE && (0, lO.jsx)(jO.b, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                gE(!1)
              },
              body: (0, lO.jsx)(GE, {
                engine: ME,
                onSetEngine: OL,
                aiHints: ey ? {
                  shown: Vy,
                  setShown: ty
                } : null,
                variation: UE ? {
                  name: QE,
                  setName: hE,
                  reload: Mk
                } : null
              })
            })]
          });
        return CO && iO.b ? xO && (0, lO.jsxs)(Qk.c, {
          className: KO()("CodeEditorBg", eL),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, lO.jsx)(hk.j, {
            children: (0, lO.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [SL, ML]
            })
          }), Oz]
        }) : (0, lO.jsxs)(tO.e, {
          className: KO()("CodeEditorBg", eL),
          close: Wk,
          escDoesExit: !1,
          show: xO,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: CO ? "LobbyCodeEditor" : "CodeBlockEditor",
          children: [(0, lO.jsx)("div", {
            className: "CodeEditorTitle",
            children: CO ? "World Code" : "Code Block"
          }), (0, lO.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, lO.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: SL
            }), (0, lO.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [ML, (0, lO.jsx)(ZE.g, {
                tooltipInner: zL("codeEditor:closeTooltip"),
                children: (0, lO.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    Wk()
                  },
                  children: (0, lO.jsx)(wO.h, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), Oz]
        })
      }))
  },
  41601: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => hO,
      e: () => QO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1768),
      dO = EO(1265);
    const BO = 200,
      HO = 160;

    function QO() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function hO(OO) {
      let {
        side: yO,
        defaultSize: EO,
        covers: LO,
        onClose: QO,
        className: hO,
        children: VO
      } = OO;
      const tO = (0, kO.useRef)(null),
        [gO, wO] = (0, kO.useState)(null),
        [bO, DO] = (0, kO.useState)(EO);
      bO !== EO && (DO(EO), wO(null));
      const UO = (0, kO.useRef)(null),
        RO = "top" === yO || "bottom" === yO,
        KO = OO => RO ? OO.clientY : OO.clientX,
        cO = () => {
          UO.current = null
        };
      return (0, dO.jsxs)("div", {
        ref: tO,
        className: zO()("ResizableSidePanel", yO && `ResizableSidePanel-${yO}`, hO, {
          Covers: "always" === LO,
          CoversWhenNarrow: "narrow" === LO,
          Dragged: null !== gO
        }),
        style: {
          [RO ? "height" : "width"]: null !== gO && void 0 !== gO ? gO : EO
        },
        children: [VO, yO && (0, dO.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": RO ? "horizontal" : "vertical",
          onPointerDown: OO => {
            if (0 !== OO.button) return;
            OO.preventDefault();
            const yO = tO.current,
              EO = Array.from(yO.parentElement.children).reduce(((OO, EO) => {
                const kO = getComputedStyle(EO);
                if (EO === yO || "0" === kO.flexGrow) return OO;
                const LO = RO ? kO.minHeight : kO.minWidth,
                  zO = parseFloat(LO);
                "auto" === LO || LO.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${LO} isn't a length, so it may be squeezed`);
                const nO = Math.max(HO, zO || 0);
                return OO + Math.max(0, (OO => RO ? OO.clientHeight : OO.clientWidth)(EO) - nO)
              }), 0),
              kO = RO ? yO.offsetHeight : yO.offsetWidth,
              LO = Math.min(BO, kO),
              zO = Math.max(LO, kO + EO);
            UO.current = {
              start: KO(OO),
              startSize: kO,
              minSize: LO,
              maxSize: zO
            }, OO.currentTarget.setPointerCapture(OO.pointerId)
          },
          onPointerMove: OO => {
            const EO = UO.current;
            if (!EO) return;
            const kO = "right" === yO || "bottom" === yO ? EO.start - KO(OO) : KO(OO) - EO.start;
            wO(Math.min(EO.maxSize, Math.max(EO.minSize, EO.startSize + kO)))
          },
          onPointerUp: cO,
          onPointerCancel: cO,
          onLostPointerCapture: cO
        }), QO && (0, dO.jsx)(nO.h, {
          className: "ResizableSidePanelClose",
          onClick: QO
        })]
      })
    }
  },
  41573: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => BO,
      h: () => dO,
      i: () => nO
    });
    var kO = EO(41577),
      LO = EO(41584),
      zO = EO(1265);
    const nO = new kO.b("aiHelperMistralSafetyCheck"),
      dO = new LO.d((() => {
        nO.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: OO
          } = await EO.e(166).then((() => EO(9085)));
          return (0, zO.jsx)(OO, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            nO.set(!1)
          }
        }
      });
    async function BO() {
      return null !== await nO.refresh() ? nO.get() : null === nO.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await dO.ask(), nO.get())
    }
  },
  41584: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    var kO = EO(41547);
    class LO {
      constructor(OO, yO) {
        this.accept = OO, this.popup = yO, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var OO, yO;
          const [{
            NotificationProvider: zO
          }, nO] = await Promise.all([Promise.resolve().then((() => EO(1631))), this.popup.notice()]), dO = zO.showPromptPopup({
            title: this.popup.title,
            subtitle: nO,
            confirmText: this.popup.confirmText,
            cancelText: null !== (OO = null === (yO = this.popup.optOut) || void 0 === yO ? void 0 : yO.cancelText) && void 0 !== OO ? OO : "general:cancel",
            neutral: void 0 !== this.popup.optOut,
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: kO.b
          });
          this.closePopup = dO.tearDownNotification;
          const BO = await dO.getResult();
          if (!0 === BO) this.accept();
          else if (!1 === BO) {
            var LO;
            null === (LO = this.popup.optOut) || void 0 === LO || LO.decline()
          }
          return !0 === BO
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  41623: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      f: () => kO
    });
    const kO = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function LO(OO, yO, EO) {
      return {
        key: OO,
        label: `Code block at ${yO.join(", ")}`,
        codeBlock: !0,
        pos: yO,
        canChangePos: EO
      }
    }
  },
  41621: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO,
      g: () => zO,
      j: () => nO,
      k: () => LO
    });
    const kO = "code block",
      LO = "World Code/";

    function zO(OO) {
      return OO.trim().toLowerCase().startsWith(LO.toLowerCase())
    }

    function nO(OO) {
      return OO.trim().slice(LO.length).replace(/^\.?\//, "")
    }
  },
  41577: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => BO,
      d: () => QO
    });
    var kO = EO(58),
      LO = EO(24),
      zO = EO(32);
    let nO = null;
    async function dO() {
      var OO, yO;
      return nO ??= Promise.resolve().then((() => EO(1286))).then((OO => OO.userContextManager)), null !== (OO = null === (yO = (await nO).peekCurrentUserContextOwner()) || void 0 === yO ? void 0 : yO.whamm) && void 0 !== OO ? OO : null
    }
    class BO {
      constructor(OO) {
        this.storageKey = OO, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = OO => (this.listen(), this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        })
      }
      get() {
        var OO, yO;
        return null === this.player ? null : null !== (OO = null !== (yO = this.unsaved.get(this.player)) && void 0 !== yO ? yO : this.readAnswers()[this.player]) && void 0 !== OO ? OO : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const OO = this.accountChanges,
          yO = await dO().catch((OO => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, OO), null)));
        return null !== yO && yO !== this.player && OO === this.accountChanges && (this.player = yO, this.notify()), this.get()
      }
      set(OO) {
        null !== this.player ? (zO.i.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: OO
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, OO), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const OO = zO.i.getItem(this.storageKey);
        return null !== OO && "object" === typeof OO ? OO : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), LO.l.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const OO of this.listeners) OO()
      }
    }

    function HO(OO) {
      return {
        answer: OO.get(),
        hasPlayer: null !== OO.getPlayer()
      }
    }

    function QO(OO) {
      const [yO, EO] = (0, kO.useState)((() => HO(OO)));
      return (0, kO.useEffect)((() => {
        const yO = OO.subscribe((() => {
          EO(HO(OO))
        }));
        return OO.refresh(), yO
      }), [OO]), yO
    }
  },
  41593: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO,
      d: () => HO,
      g: () => QO,
      h: () => BO,
      i: () => hO
    });
    var kO = EO(58),
      LO = EO(32),
      zO = EO(92);
    class nO {
      constructor(OO, yO, EO) {
        let kO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = OO, this.defaultValue = yO, this.parse = EO, this.canChange = kO, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var OO;
          null === this.value && (this.value = null !== (OO = this.parse(LO.i.getItem(this.storageKey))) && void 0 !== OO ? OO : this.defaultValue);
          return this.value
        }, this.set = OO => {
          this.value = OO, LO.i.setItem(this.storageKey, OO);
          for (const yO of this.listeners) yO(OO)
        }
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
    }

    function dO(OO) {
      return "boolean" === typeof OO ? OO : null
    }
    const BO = new nO("codeEditorLightMode", !1, dO),
      HO = new nO("codeEditorAiHints", !0, dO),
      QO = new nO("codeEditorAiKeySafetyCheck", !0, dO, zO.featureFlags.isOwnTopLevelSite);

    function hO(OO) {
      const [yO, EO] = (0, kO.useState)(OO.get);
      return (0, kO.useEffect)((() => {
        const yO = OO.subscribe(EO);
        return EO(OO.get()), yO
      }), [OO]), [yO, OO.set]
    }
  },
  41547: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO
    });
    const kO = "CodeEditorPopup"
  },
  41598: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => HO,
      g: () => BO
    });
    var kO = EO(1631),
      LO = EO(41573),
      zO = EO(41593),
      nO = EO(41547);

    function dO(OO, yO, EO) {
      OO ? EO(!0) : kO.NotificationProvider.showPromptPopup({
        title: yO,
        confirmText: "general:yes",
        destructive: !0,
        cancelText: "general:no",
        middleScreenPopupContainerClassName: nO.b
      }).getResult().then((OO => {
        !0 === OO && EO(!1)
      }))
    }

    function BO(OO) {
      dO(OO, "aiHelperSafetyCheck:offWarning", (OO => {
        LO.i.set(OO)
      }))
    }

    function HO(OO) {
      dO(OO, "codeEditorAiKeySafetyCheck:offWarning", zO.g.set)
    }
  },
  41564: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => pO,
      E: () => vO,
      F: () => VO,
      H: () => oO,
      J: () => GO,
      L: () => ZO,
      O: () => sO,
      e: () => gO,
      i: () => BO,
      m: () => wO,
      n: () => JO,
      r: () => dO,
      u: () => QO,
      v: () => tO,
      w: () => bO,
      z: () => KO
    });
    var kO = EO(4074),
      LO = EO(41556);
    const zO = "bloxd-world-code-directory-sync",
      nO = "handles",
      dO = "[INVALID SCHEMATIC PLACEHOLDER]";

    function BO(OO, yO) {
      return `${OO}::${yO}`
    }
    const HO = new Set(["node_modules", ".git"]);

    function QO() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function hO() {
      return new Promise(((OO, yO) => {
        const EO = indexedDB.open(zO, 1);
        EO.onupgradeneeded = () => {
          const OO = EO.result;
          OO.objectStoreNames.contains(nO) || OO.createObjectStore(nO)
        }, EO.onsuccess = () => {
          OO(EO.result)
        }, EO.onerror = () => {
          var OO;
          yO(null !== (OO = EO.error) && void 0 !== OO ? OO : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function VO(OO, yO) {
      const EO = await hO();
      try {
        await new Promise(((kO, LO) => {
          const zO = EO.transaction(nO, "readwrite");
          zO.objectStore(nO).put(yO, OO), zO.oncomplete = () => {
            kO()
          }, zO.onerror = () => {
            var OO;
            LO(null !== (OO = zO.error) && void 0 !== OO ? OO : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        EO.close()
      }
    }
    async function tO(OO) {
      const yO = await hO();
      try {
        return await new Promise(((EO, kO) => {
          const LO = yO.transaction(nO, "readonly").objectStore(nO).get(OO);
          LO.onsuccess = () => {
            var OO;
            EO(null !== (OO = LO.result) && void 0 !== OO ? OO : null)
          }, LO.onerror = () => {
            var OO;
            kO(null !== (OO = LO.error) && void 0 !== OO ? OO : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        yO.close()
      }
    }
    async function gO(OO) {
      const yO = await hO();
      try {
        await new Promise(((EO, kO) => {
          const LO = yO.transaction(nO, "readwrite");
          LO.objectStore(nO).delete(OO), LO.oncomplete = () => {
            EO()
          }, LO.onerror = () => {
            var OO;
            kO(null !== (OO = LO.error) && void 0 !== OO ? OO : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        yO.close()
      }
    }
    async function wO(OO) {
      const yO = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await OO.queryPermission(yO) || "granted" === await OO.requestPermission(yO)
    }
    async function bO(OO) {
      if (!QO()) return null;
      try {
        const yO = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await VO(OO, yO), yO
      } catch (yO) {
        if (function(OO) {
            return OO instanceof DOMException && "AbortError" === OO.name
          }(yO)) return null;
        throw yO
      }
    }

    function DO(OO) {
      return OO.startsWith(".") || HO.has(OO)
    }

    function UO(OO) {
      if (!OO) return !0;
      const yO = OO.split("/");
      for (const EO of yO)
        if ("" === EO || "." === EO || ".." === EO) return !1;
      return !0
    }
    async function RO(OO, yO, EO) {
      for await (const [zO, nO] of OO.entries()) {
        if ("directory" === nO.kind) {
          if (DO(zO)) continue;
          const OO = yO ? `${yO}/${zO}` : zO;
          if (!UO(OO)) continue;
          await RO(nO, OO, EO);
          continue
        }
        const OO = yO ? `${yO}/${zO}` : zO;
        if (!(0, kO.s)(OO) && !(0, LO.c)(OO)) continue;
        const dO = await nO.getFile();
        EO[OO] = (0, LO.c)(OO) ? await mO(dO) : await dO.text()
      }
    }
    async function KO(OO) {
      const yO = {};
      return await RO(OO, "", yO), yO
    }

    function cO(OO) {
      return !(!OO || OO !== OO.trim() || OO.startsWith("/") || OO.includes("\\") || OO.includes("\0")) && UO(OO)
    }
    async function FO(OO, yO, EO) {
      const kO = yO.split("/"),
        LO = kO[kO.length - 1];
      let zO = OO;
      for (let nO = 0; nO < kO.length - 1; nO++) zO = await zO.getDirectoryHandle(kO[nO], {
        create: EO
      });
      return {
        dir: zO,
        fileName: LO
      }
    }
    async function fO(OO, yO, EO) {
      if (!cO(yO)) throw new Error(`Refusing to write unsafe path: ${yO}`);
      const {
        dir: kO,
        fileName: LO
      } = await FO(OO, yO, !0), zO = await kO.getFileHandle(LO, {
        create: !0
      }), nO = await zO.createWritable();
      await nO.write(EO), await nO.close()
    }
    async function GO(OO, yO, EO) {
      const kO = await async function(OO, yO) {
        if (!cO(yO)) return null;
        try {
          const {
            dir: EO,
            fileName: kO
          } = await FO(OO, yO, !1), LO = await EO.getFileHandle(kO), zO = await LO.getFile();
          return await zO.text()
        } catch (EO) {
          if (EO instanceof DOMException && ("NotFoundError" === EO.name || "NotAllowedError" === EO.name)) return null;
          throw EO
        }
      }(OO, yO);
      kO !== EO && await fO(OO, yO, EO)
    }
    async function ZO(OO, yO, EO) {
      if (!(0, kO.s)(yO) && !(0, LO.c)(yO)) throw new Error(`Refusing to write non-allowlisted path: ${yO}`);
      if ((0, LO.c)(yO)) {
        if (await jO(OO, yO) === dO) throw new Error(`Move the binary schematic ${yO} outside the linked folder before syncing its placeholder`)
      }
      await fO(OO, yO, EO)
    }
    async function vO(OO, yO) {
      if (!cO(yO)) throw new Error(`Refusing to remove unsafe path: ${yO}`);
      try {
        const {
          dir: EO,
          fileName: kO
        } = await FO(OO, yO, !1);
        await EO.removeEntry(kO)
      } catch (EO) {
        if (EO instanceof DOMException && ("NotFoundError" === EO.name || "NotAllowedError" === EO.name)) return;
        throw EO
      }
    }
    async function JO(OO, yO) {
      if (!cO(yO)) return null;
      try {
        const EO = yO.split("/");
        let kO = OO;
        for (const OO of EO) kO = await kO.getDirectoryHandle(OO);
        return kO
      } catch (EO) {
        if (EO instanceof DOMException && ("NotFoundError" === EO.name || "NotAllowedError" === EO.name)) return null;
        throw EO
      }
    }
    async function pO(OO, yO) {
      if ((0, kO.s)(yO) || (0, LO.c)(yO)) {
        if ((0, LO.c)(yO)) {
          if (await jO(OO, yO) === dO) throw new Error(`Refusing to remove a binary schematic: ${yO}`)
        }
        await vO(OO, yO)
      }
    }
    async function mO(OO) {
      if (OO.size > 64) return dO;
      const yO = await OO.text();
      return Array.from(yO).some((OO => {
        const yO = OO.charCodeAt(0);
        return yO < 9 || yO > 13 && yO < 32 || 65533 === yO
      })) ? dO : yO
    }
    async function jO(OO, yO) {
      try {
        const {
          dir: EO,
          fileName: kO
        } = await FO(OO, yO, !1);
        return await mO(await (await EO.getFileHandle(kO)).getFile())
      } catch (EO) {
        if (EO instanceof DOMException && "NotFoundError" === EO.name) return null;
        throw EO
      }
    }
    async function sO(OO, yO) {
      const EO = await KO(OO);
      for (const kO of Object.keys(EO)) kO in yO || (0, LO.c)(kO) || await pO(OO, kO);
      for (const [zO, nO] of Object.entries(yO))((0, kO.s)(zO) || (0, LO.c)(zO)) && await ZO(OO, zO, nO)
    }

    function oO(OO, yO) {
      var EO, kO;
      let LO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const zO = null !== (EO = LO.debounceMs) && void 0 !== EO ? EO : 300,
        nO = null !== (kO = LO.pollMs) && void 0 !== kO ? kO : 1e3;
      let dO = !1,
        BO = null,
        HO = null,
        QO = null;
      const hO = () => {
          dO || (BO && clearTimeout(BO), BO = setTimeout((() => {
            BO = null, VO()
          }), zO))
        },
        VO = async () => {
          if (!dO) try {
            if (!await wO(OO, "readwrite")) return;
            const EO = await KO(OO);
            dO || yO(EO)
          } catch (EO) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", EO)
          }
        };
      VO();
      const tO = window.FileSystemObserver;
      if (tO) try {
        QO = new tO((() => {
          hO()
        })), QO.observe(OO, {
          recursive: !0
        })
      } catch (gO) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", gO), QO = null
      }
      return QO || (HO = setInterval((() => {
        hO()
      }), nO)), () => {
        dO = !0, BO && clearTimeout(BO), HO && clearInterval(HO), QO && QO.disconnect()
      }
    }
  },
  41193: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => DO
    });
    var kO = EO(1431),
      LO = EO(58),
      zO = EO(74),
      nO = EO(1358),
      dO = EO(1230),
      BO = EO.n(dO),
      HO = EO(2158),
      QO = EO(1674),
      hO = EO(1443),
      VO = EO(1787),
      tO = EO(2070),
      gO = EO(1784),
      wO = EO(1265);
    const bO = 14;

    function DO(OO) {
      let {
        className: yO,
        triggerElementRef: EO,
        options: dO
      } = OO;
      const {
        t: DO
      } = (0, nO.B)(), [UO, RO] = (0, LO.useState)(!1), [KO, cO] = (0, LO.useState)({
        x: 0,
        y: 0
      }), FO = (0, LO.useRef)(null);
      (0, LO.useEffect)((() => {
        let OO = null;
        const yO = yO => {
            OO = {
              x: yO.clientX,
              y: yO.clientY
            }
          },
          kO = yO => {
            if (null === OO || !(0, gO.e)(OO, yO)) return;
            OO = null;
            const EO = bO * (0, HO.getRemInPx)();
            cO({
              x: Math.min(yO.clientX, window.innerWidth - EO - 5),
              y: yO.clientY
            }), RO((OO => !OO))
          },
          LO = OO => {
            var yO;
            null !== (yO = FO.current) && void 0 !== yO && yO.contains(OO.relatedTarget) || RO(!1)
          },
          zO = EO.current;
        return zO.addEventListener("pointerdown", yO), zO.addEventListener("pointerup", kO), zO.addEventListener("mouseleave", LO), () => {
          zO.removeEventListener("pointerdown", yO), zO.removeEventListener("pointerup", kO), zO.removeEventListener("mouseleave", LO)
        }
      }), [EO]), (0, LO.useEffect)((() => {
        if (UO) return (0, tO.c)("pointerdown", (OO => {
          !FO.current || FO.current.contains(OO.target) || EO.current.contains(OO.target) || RO(!1)
        }))
      }), [UO, EO]), (0, LO.useLayoutEffect)((() => {
        if (!UO || !FO.current) return;
        const OO = FO.current.getBoundingClientRect().height,
          yO = Math.max(5, window.innerHeight - OO - 5);
        KO.y > yO && cO({
          x: KO.x,
          y: yO
        })
      }), [UO, KO]), (0, hO.s)("popup", FO, (() => {
        RO(!1)
      }), UO);
      const fO = dO.filter((OO => !1 !== OO.show));
      return UO && 0 !== fO.length ? (0, zO.createPortal)((0, wO.jsx)(kO.b, {
        level: 3,
        surface: "raised",
        ref: FO,
        className: BO()("FloatingActions", {
          [yO]: yO
        }),
        style: {
          width: `${bO}rem`,
          top: KO.y,
          left: KO.x
        },
        children: fO.map((OO => {
          let {
            icon: yO,
            text: EO,
            onPointerDown: kO,
            analyticsClick: LO
          } = OO;
          return (0, wO.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: OO => {
              void 0 !== LO && (0, VO.reportAnalyticsClick)(LO), kO(OO), RO(!1), OO.stopPropagation()
            },
            children: [(0, wO.jsx)(QO.c, {
              name: yO
            }), (0, wO.jsx)("div", {
              children: DO(EO)
            })]
          }, EO)
        }))
      }), function() {
        var OO;
        return null !== (OO = document.querySelector(".WholeAppWrapperInner")) && void 0 !== OO ? OO : document.body
      }()) : null
    }
  },
  41199: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => hO
    });
    var kO = EO(2463),
      LO = EO(4102),
      zO = EO(41202),
      nO = EO(41211);
    const dO = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function BO(OO, yO) {
      return async () => function(OO, yO, EO) {
        return null === yO ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : yO.ok ? {
          message: {
            key: dO[OO.type]
          },
          next: EO
        } : {
          message: {
            fromServer: yO.message
          },
          next: null
        }
      }(OO, await (0, zO.f)(OO), yO())
    }

    function HO(OO) {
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
        run: BO({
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
            run: BO({
              type: "unban",
              name: OO
            }, (() => null))
          }
        }(OO)))
      }
    }

    function QO(OO, yO) {
      if (null === OO) return [];
      const EO = [],
        kO = function(OO, yO) {
          var EO, kO;
          return null !== (EO = null !== (kO = OO.here.find((OO => OO.name === yO))) && void 0 !== kO ? kO : OO.away.find((OO => OO.name === yO))) && void 0 !== EO ? EO : null
        }(OO, yO);
      var zO, dO;
      null !== kO && void 0 !== kO && kO.can.kick && EO.push((zO = yO, dO = kO.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: BO({
          type: "kick",
          name: zO
        }, (() => dO ? HO(zO) : null))
      })), null !== kO && void 0 !== kO && kO.can.ban && EO.push(HO(yO));
      const QO = null !== kO && (0, nO.k)(kO).length > 0;
      let hO = "lobbyManageEntry:manageLobby";
      return QO && (hO = "none" === kO.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), EO.push({
        kind: "leave",
        icon: "users-gear",
        text: hO,
        destructive: !1,
        onClick: () => {
          (0, LO.h)({
            page: "players",
            focusName: yO,
            source: QO ? "profile_card_role" : "profile_card"
          })
        }
      }), EO
    }

    function hO(OO) {
      var yO;
      return QO(null !== (yO = kO.e.get("lobbyManage")) && void 0 !== yO ? yO : null, OO)
    }
  },
  37479: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO,
      f: () => gO
    });
    var kO = EO(58),
      LO = EO(1631),
      zO = EO(1358),
      nO = EO(1772),
      dO = EO(6040),
      BO = EO(7395),
      HO = EO(1431),
      QO = EO(1461),
      hO = EO(1265);

    function VO(OO) {
      let {
        loading: yO,
        schematics: EO,
        onSchematicPicked: kO,
        selectedSchematicIdList: LO = [],
        disableAutoExport: BO
      } = OO;
      const {
        t: HO
      } = (0, zO.B)();
      return (0, hO.jsxs)("div", {
        className: "SchematicList",
        children: [yO && (0, hO.jsx)(nO.d, {}), !yO && 0 === EO.length && (0, hO.jsx)("div", {
          className: "NoSchematicsText",
          children: HO("worldBuilder:noSavedSchematic")
        }), !yO && EO.map((OO => (0, hO.jsx)(dO.d, {
          source: {
            type: "schematic",
            schematic: OO
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            kO(OO)
          },
          isSelected: LO.includes(OO.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: OO.isAutoExported && BO,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, OO.schematicId)))]
      })
    }

    function tO(OO) {
      let {
        ownedSchematics: yO,
        currentWorldSchematicId: EO,
        onClose: LO
      } = OO;
      const {
        t: nO
      } = (0, zO.B)(), [dO, tO] = (0, kO.useState)(null);
      return (0, hO.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === dO && (0, hO.jsxs)(hO.Fragment, {
          children: [(0, hO.jsx)(QO.c, {
            role: "heading",
            "aria-level": 1,
            children: nO("worldBuilder:schematicList")
          }), (0, hO.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, hO.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: nO("worldBuilder:clickSchematicForOptions")
            }), (0, hO.jsx)(HO.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, hO.jsx)(VO, {
                loading: !1,
                schematics: yO,
                onSchematicPicked: OO => {
                  tO(OO)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== dO && (0, hO.jsx)(BO.i, {
          schematic: dO,
          inSourceWorld: dO.schematicId === EO,
          onSchematicUpdate: OO => {
            tO(OO)
          },
          onClose: () => {
            tO(null), LO()
          }
        })]
      })
    }

    function gO(OO) {
      let {
        ownedSchematics: yO,
        currentWorldSchematicId: EO,
        onClose: kO
      } = OO;
      LO.NotificationProvider.showCustomPopup({
        body: OO => (0, hO.jsx)(tO, {
          ownedSchematics: yO,
          currentWorldSchematicId: EO,
          onClose: OO
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: kO,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  37671: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => GO,
      e: () => FO,
      g: () => fO,
      j: () => gO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(74),
      dO = EO(1646),
      BO = EO(1768),
      HO = EO(1643),
      QO = EO(1443),
      hO = EO(1358),
      VO = EO(37674),
      tO = EO(1265);

    function gO(OO) {
      const [yO, EO] = (0, zO.useState)((() => (0, VO.t)(OO)));
      return (0, zO.useEffect)((() => (EO((0, VO.t)(OO)), (0, VO.S)((() => {
        EO((0, VO.t)(OO))
      })))), [OO]), yO
    }

    function wO(OO, yO) {
      "function" === typeof OO ? OO(yO) : OO && (OO.current = yO)
    }

    function bO(OO) {
      let {
        tutorial: yO,
        step: EO,
        enabled: kO = !0
      } = OO;
      const LO = gO(yO);
      return kO && LO === EO
    }

    function DO(OO, yO) {
      const EO = (0, VO.u)(OO),
        kO = EO.indexOf(yO);
      return !EO.slice(kO + 1).some((yO => (0, VO.D)(OO, yO)))
    }

    function UO(OO, yO, EO, kO) {
      let {
        tutorial: LO,
        step: zO,
        waitForClick: nO = !1,
        onPrevious: dO
      } = OO;
      const BO = yO && (0, VO.A)(LO, zO),
        HO = yO && !DO(LO, zO),
        hO = nO ? kO : EO;
      let tO = null;
      BO ? tO = () => {
        null === dO || void 0 === dO || dO(), (0, VO.x)(LO, zO)
      } : HO && (tO = () => {
        (0, VO.p)(LO)
      }), (0, QO.s)("popup", null !== hO && void 0 !== hO ? hO : EO, tO, yO && null !== hO, null, BO ? void 0 : "controller:menusSkipTutorial")
    }

    function RO(OO) {
      let {
        tutorial: yO,
        step: EO,
        text: kO,
        waitForClick: LO = !1,
        onPrevious: zO
      } = OO;
      const {
        t: nO
      } = (0, hO.B)(), dO = DO(yO, EO);
      return (0, tO.jsxs)(tO.Fragment, {
        children: [(0, tO.jsx)("div", {
          className: "TutorialStepText",
          children: kO
        }), (0, tO.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, VO.A)(yO, EO) && (0, tO.jsx)(BO.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === zO || void 0 === zO || zO(), (0, VO.x)(yO, EO)
            },
            children: nO("tutorial:back")
          }), !LO && (0, tO.jsx)(BO.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, VO.i)(EO)
            },
            padDefaultFocus: !0,
            children: nO(dO ? "tutorial:done" : "tutorial:next")
          }), !dO && (0, tO.jsx)(BO.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, VO.p)(yO)
            },
            children: nO("tutorial:skip")
          })]
        })]
      })
    }
    const KO = 6;

    function cO(OO) {
      let {
        rect: yO,
        margin: EO
      } = OO;
      const kO = Math.max(0, yO.top - EO),
        LO = yO.bottom + EO,
        zO = Math.max(0, yO.left - EO),
        nO = yO.right + EO;
      return (0, tO.jsxs)(tO.Fragment, {
        children: [(0, tO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: kO
          }
        }), (0, tO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: LO,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, tO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kO,
            left: 0,
            width: zO,
            height: LO - kO
          }
        }), (0, tO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kO,
            left: nO,
            right: 0,
            height: LO - kO
          }
        })]
      })
    }

    function FO(OO) {
      let {
        target: yO,
        placement: EO,
        boxRef: kO,
        className: BO,
        spotlight: QO = !0,
        spotlightMargin: hO = KO,
        children: VO
      } = OO;
      const {
        getArrowProps: gO,
        getTooltipProps: wO,
        setTooltipRef: bO,
        setTriggerRef: DO,
        update: UO
      } = (0, dO.e)({
        placement: EO,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, hO]
      });
      (0, zO.useLayoutEffect)((() => {
        DO(yO)
      }), [yO, DO]);
      const RO = function(OO, yO) {
        const [EO, kO] = (0, zO.useState)(null);
        return (0, zO.useEffect)((() => {
          if (!yO || !OO) return void kO(null);
          let EO = 0,
            LO = null;
          const zO = () => {
            const yO = OO.getBoundingClientRect();
            LO && yO.left === LO.left && yO.top === LO.top && yO.width === LO.width && yO.height === LO.height || (LO = yO, kO(yO)), EO = requestAnimationFrame(zO)
          };
          return zO(), () => {
            cancelAnimationFrame(EO)
          }
        }), [OO, yO]), EO
      }(yO, QO);
      (0, zO.useEffect)((() => {
        null === UO || void 0 === UO || UO()
      }), [RO, UO]), (0, zO.useEffect)((() => {
        if (QO || !yO || !UO) return;
        const OO = new ResizeObserver((() => {
          UO()
        }));
        return OO.observe(yO), yO.parentElement && OO.observe(yO.parentElement), () => {
          OO.disconnect()
        }
      }), [yO, QO, UO]), (0, zO.useEffect)((() => {
        QO && (null === yO || void 0 === yO || yO.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [yO, QO]);
      const FO = (0, zO.useCallback)((OO => {
        bO(OO), kO && (kO.current = OO)
      }), [bO, kO]);
      return (0, nO.createPortal)((0, tO.jsxs)(tO.Fragment, {
        children: [RO && (0, tO.jsx)(cO, {
          rect: RO,
          margin: hO
        }), (0, tO.jsxs)("div", {
          ref: FO,
          ...wO({
            className: LO()("tooltip-container SmallTextLight TutorialStep", BO)
          }),
          children: [VO, (0, tO.jsx)("div", {
            ...gO({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, HO.o)())
    }
    const fO = (0, zO.forwardRef)((function(OO, yO) {
      let {
        placement: EO = "right",
        children: kO,
        ...LO
      } = OO;
      const nO = bO(LO),
        dO = (0, zO.useRef)(null),
        BO = (0, zO.useRef)(null);
      UO(LO, nO, dO, BO);
      const [HO, QO] = (0, zO.useState)(null), hO = kO.ref, VO = (0, zO.useCallback)((OO => {
        BO.current = OO, QO(OO), wO(yO, OO), wO(hO, OO)
      }), [yO, hO]);
      return (0, tO.jsxs)(tO.Fragment, {
        children: [(0, zO.cloneElement)(kO, {
          ref: VO
        }), nO && (0, tO.jsx)(FO, {
          target: HO,
          placement: EO,
          boxRef: dO,
          children: (0, tO.jsx)(RO, {
            ...LO
          })
        })]
      })
    }));

    function GO(OO) {
      const yO = bO(OO),
        EO = (0, zO.useRef)(null);
      return UO(OO, yO, EO, null), yO ? (0, nO.createPortal)((0, tO.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, tO.jsx)("div", {
          ref: EO,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, tO.jsx)(RO, {
            ...OO
          })
        })
      }), (0, HO.o)()) : null
    }
  },
  41612: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    var kO = EO(21),
      LO = EO(1603);

    function zO() {
      const {
        clientEscMenuOptions: OO
      } = (0, kO.r)(["clientEscMenuOptions"]);
      return (0, LO.v)() && OO.showChat
    }
  },
  37674: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => jO,
      D: () => ZO,
      H: () => lO,
      K: () => TO,
      N: () => uO,
      P: () => iO,
      S: () => qO,
      e: () => BO,
      i: () => pO,
      l: () => dO,
      p: () => oO,
      t: () => vO,
      u: () => FO,
      x: () => sO
    });
    var kO = EO(32);
    const LO = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      zO = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      nO = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      dO = zO.filter((OO => "docsButton" !== OO)),
      BO = nO.filter((OO => "aiHelperButton" !== OO)),
      HO = "codeEditorTutorials",
      QO = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      hO = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let VO = null,
      tO = null;
    const gO = new Set,
      wO = new Set;
    let bO = null;
    const DO = new Set,
      UO = new Set;

    function RO() {
      UO.forEach((OO => {
        OO()
      }))
    }

    function KO() {
      if (!VO) {
        const OO = kO.i.getItem(HO);
        VO = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof OO && null !== OO ? OO : {}
        }
      }
      return VO
    }

    function cO(OO) {
      const yO = KO();
      yO[OO] || (VO = {
        ...yO,
        [OO]: !0
      }, kO.i.setItem(HO, VO))
    }

    function FO(OO) {
      return "docsOverview" === OO ? zO : "aiHelperOverview" === OO ? nO : tO ? LO[tO] : []
    }

    function fO(OO) {
      return ("worldCodeButton" !== OO || !KO().worldCodeIntroShown) && !DO.has(OO)
    }

    function GO(OO) {
      var yO;
      return (null === (yO = bO) || void 0 === yO ? void 0 : yO.name) === OO ? bO.stepsDone : gO
    }

    function ZO(OO, yO) {
      if (! function(OO) {
          return bO ? bO.name === OO : "welcome" === OO
        }(OO) || !fO(yO) || GO(OO).has(yO)) return !1;
      if (bO) return !0;
      const EO = QO[yO];
      return EO ? !KO()[EO] || wO.has(yO) : !KO()[hO[OO]]
    }

    function vO(OO) {
      var yO;
      return null !== (yO = FO(OO).find((yO => ZO(OO, yO)))) && void 0 !== yO ? yO : null
    }

    function JO(OO) {
      var yO;
      cO(hO[OO]), (null === (yO = bO) || void 0 === yO ? void 0 : yO.name) === OO && (bO = null)
    }

    function pO(OO) {
      const yO = (bO ? [bO.name] : ["welcome", "docsOverview"]).find((yO => vO(yO) === OO));
      if (!yO) return;
      GO(yO).add(OO);
      const EO = QO[OO];
      EO && (cO(EO), bO || wO.add(OO)), null === vO(yO) && JO(yO), RO()
    }

    function mO(OO, yO) {
      const EO = FO(OO),
        kO = GO(OO);
      for (let LO = EO.indexOf(yO) - 1; LO >= 0; LO--)
        if (kO.has(EO[LO]) && fO(EO[LO])) return EO[LO];
      return null
    }

    function jO(OO, yO) {
      return null !== mO(OO, yO)
    }

    function sO(OO, yO) {
      const EO = mO(OO, yO);
      EO && (GO(OO).delete(EO), RO())
    }

    function oO(OO) {
      JO(OO), "welcome" === OO && FO("welcome").forEach((OO => {
        const yO = QO[OO];
        yO && cO(yO)
      })), RO()
    }

    function iO(OO) {
      bO = {
        name: OO,
        stepsDone: new Set
      }, RO()
    }

    function lO() {
      (bO || 0 !== gO.size || 0 !== wO.size) && (bO = null, gO.clear(), wO.clear(), RO())
    }

    function TO(OO, yO) {
      const EO = yO ? OO : tO === OO ? null : tO;
      EO !== tO && (tO = EO, RO())
    }

    function uO(OO, yO) {
      DO.has(OO) === yO && (yO ? DO.delete(OO) : DO.add(OO), RO())
    }

    function qO(OO) {
      return UO.add(OO), () => {
        UO.delete(OO)
      }
    }
  },
  40599: (OO, yO, EO) => {
    EO.d(yO, {
      B: () => QO,
      E: () => hO,
      F: () => RO,
      H: () => DO,
      J: () => UO,
      N: () => cO,
      e: () => LO,
      g: () => gO,
      i: () => nO,
      k: () => wO,
      n: () => KO,
      q: () => VO,
      u: () => FO,
      x: () => zO
    });
    var kO = EO(2382);
    const LO = [{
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

    function zO(OO) {
      return (0, kO.o)(OO.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function nO(OO, yO) {
      const {
        numLines: EO,
        charsPerLine: kO
      } = LO[yO];
      return fO(OO, EO, kO, !1)
    }
    const dO = 7 / 8,
      BO = .25,
      HO = 8;

    function QO(OO, yO) {
      return {
        width: Math.min(OO, HO) - 2 * BO,
        height: Math.min(yO, HO) - 2 * BO
      }
    }

    function hO(OO, yO, EO) {
      const kO = QO(OO, yO),
        {
          numLines: zO,
          charsPerLine: nO
        } = LO[EO];
      return {
        numLines: Math.max(1, Math.floor(zO / dO * kO.height)),
        charsPerLine: Math.max(1, Math.floor(nO * kO.width))
      }
    }

    function VO(OO, yO, EO, kO) {
      const {
        numLines: LO,
        charsPerLine: zO
      } = hO(EO, kO, yO);
      return fO(OO, LO, zO, !1)
    }
    const tO = Math.max(...LO.map(((OO, yO) => {
        const {
          numLines: EO,
          charsPerLine: kO
        } = hO(HO, HO, yO);
        return EO * (3 * kO + 1)
      }))),
      gO = (Math.max(17e3, tO + 1e3), 32e3);

    function wO(OO) {
      return OO.slice(0, gO)
    }
    const bO = 512e3,
      DO = 64,
      UO = bO;

    function RO(OO) {
      const yO = Math.max(0, UO - OO);
      return Math.min(bO, yO)
    }

    function KO(OO, yO) {
      return OO.slice(0, RO(yO))
    }
    const cO = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nH: {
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

    function FO(OO, yO) {
      const {
        numLines: EO,
        charsPerLine: kO
      } = cO[yO];
      return fO(OO, EO, kO, !1)
    }

    function fO(OO, yO, EO, kO, LO) {
      (LO || kO) && (OO = OO.slice(0, null !== LO && void 0 !== LO ? LO : yO * EO));
      const zO = OO.split("\n");
      if (zO.length > yO && zO.splice(yO, zO.length - yO), !kO)
        for (let nO = 0; nO < zO.length; nO++) {
          const OO = zO[nO];
          OO.length > EO && (zO[nO] = OO.substring(0, EO), zO.length < yO && zO.splice(nO + 1, 0, OO.substring(EO)))
        }
      return zO.join("\n")
    }
  },
  41604: (OO, yO, EO) => {
    function kO(OO, yO) {
      return null === OO || null === yO ? OO === yO : OO[0] === yO[0] && OO[1] === yO[1] && OO[2] === yO[2]
    }

    function LO(OO) {
      return [OO[0] + .5, OO[1] + .5, OO[2] + .5]
    }
    EO.d(yO, {
      e: () => LO,
      h: () => kO
    })
  },
  41539: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO,
      h: () => dO
    });
    const kO = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      LO = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      zO = {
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
      nO = {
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
      dO = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: kO.files,
          dependencies: kO.dependencies,
          bundledSource: kO.bundledSource,
          types: kO.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: LO.files,
          dependencies: LO.dependencies,
          bundledSource: LO.bundledSource,
          types: LO.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: zO.files,
          dependencies: zO.dependencies,
          bundledSource: zO.bundledSource,
          types: zO.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: nO.files,
          dependencies: nO.dependencies,
          bundledSource: nO.bundledSource,
          types: nO.types
        }
      };

    function BO(OO) {
      const yO = [],
        EO = new Set,
        kO = OO => {
          if (EO.has(OO)) return;
          const LO = dO[OO];
          if (LO) {
            EO.add(OO);
            for (const OO of LO.dependencies) kO(OO);
            yO.push(OO)
          }
        };
      for (const LO of OO) kO(LO);
      return yO
    }
  },
  41551: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO,
      i: () => dO,
      j: () => nO,
      m: () => zO,
      n: () => HO,
      q: () => QO,
      s: () => gO,
      t: () => tO,
      w: () => VO
    });
    var kO = EO(709);
    const LO = ["quickjs", "ses"];

    function zO(OO) {
      return LO.includes(OO)
    }

    function nO(OO) {
      return OO === kO.g || OO === kO.i
    }

    function dO(OO, yO) {
      return OO === kO.g && yO === kO.i || OO === kO.i && yO === kO.g
    }

    function BO(OO) {
      const yO = kO.i in OO,
        EO = kO.g in OO;
      return yO && EO ? null : yO ? kO.i : EO ? kO.g : null
    }

    function HO(OO, yO, EO) {
      const kO = `${yO}/`;
      return OO.filter((OO => OO.startsWith(kO))).map((OO => [OO, `${EO}/${OO.slice(kO.length)}`]))
    }

    function QO(OO, yO) {
      let EO = 0;
      for (const [kO, LO] of Object.entries(OO)) kO !== yO && (EO += LO.length);
      return EO
    }
    const hO = "@plugins/";

    function VO(OO) {
      return `${hO}${OO}`
    }

    function tO(OO, yO) {
      return `/node_modules/@plugins/${OO}/${yO}`
    }

    function gO(OO) {
      if (!OO.startsWith(hO)) return null;
      const yO = OO.slice(hO.length);
      return function(OO) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(OO)
      }(yO) ? yO : null
    }
  },
  41556: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      g: () => LO,
      j: () => nO,
      k: () => BO,
      m: () => zO
    });
    var kO = EO(4074);
    const LO = 5,
      zO = "[SCHEMATIC]",
      nO = 1024e4;

    function dO(OO) {
      return OO.endsWith(".bloxdschem") && (0, kO.s)(OO.slice(0, -11) + ".ts") && OO.length <= 64
    }

    function BO(OO) {
      return Object.fromEntries(Object.keys(OO).map((OO => [OO, zO])))
    }
  },
  41219: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);